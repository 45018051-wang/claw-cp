import { WebSocket } from 'ws';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WS_URL = `ws://127.0.0.1:18800/devtools/page/115E1C5F634044E030577000B874417A`;
const OUT_DIR = path.join(__dirname, 'captured');
const TOTAL = 24;

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

let msgId = 1;
const pending = new Map();
const ws = new WebSocket(WS_URL);

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = msgId++;
    pending.set(id, { resolve, reject, method });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

ws.on('message', (data) => {
  const msg = JSON.parse(data.toString());
  if (msg.id && pending.has(msg.id)) {
    const p = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) p.reject(new Error(`${p.method}: ${JSON.stringify(msg.error)}`));
    else p.resolve(msg.result || {});
  }
});

ws.on('open', async () => {
  try {
    console.log('CDP connected');
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false,
      screenWidth: 1920, screenHeight: 1080,
    });
    await send('Runtime.evaluate', {
      expression: "localStorage.removeItem('presentation-cursor-v4'); location.href='http://localhost:5203/claw-cp/'; undefined",
      awaitPromise: false,
    });
    await sleep(3000);

    for (let i = 0; i < TOTAL; i++) {
      await sleep(800);
      const check = await send('Runtime.evaluate', {
        expression: `JSON.stringify({
          broken: [...document.images].filter(img => !img.complete || img.naturalWidth === 0).length,
          total: [...document.images].length,
          firstBroken: [...document.images].filter(img => !img.complete || img.naturalWidth === 0).map(img=>img.src).slice(0,3)
        })`,
        returnByValue: true,
      });
      const info = JSON.parse(check.result.value);
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      const out = path.join(OUT_DIR, `step_${String(i).padStart(2, '0')}.png`);
      fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
      const broken = info.broken;
      console.log(`Step ${i}: ${Math.round(fs.statSync(out).size / 1024)}kB, broken=${broken}/${info.total}${broken ? ' FIRST=' + info.firstBroken[0] : ''}`);
      if (i < TOTAL - 1) {
        await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
        await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39 });
        await sleep(1000);
      }
    }
    ws.close();
    process.exit(0);
  } catch (e) {
    console.error(e);
    ws.close();
    process.exit(1);
  }
});

ws.on('error', (e) => { console.error('WS error', e); process.exit(1); });
