import pptxgen from 'pptxgenjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, 'wxl_claw_product_intro.pptx');
const capturedDir = path.join(__dirname, 'captured');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'OpenClaw / Wxl_Claw';
pptx.company = 'OpenClaw';
pptx.subject = 'wxl_claw 产品介绍';
pptx.title = 'wxl_claw 产品介绍';
pptx.lang = 'zh-CN';
pptx.defineLayout({ name: 'CUSTOM_WIDE', width: 13.333, height: 7.5 });
pptx.layout = 'CUSTOM_WIDE';
pptx.margin = 0;

const C = {
  ink: '15171A',
  muted: '667085',
  cream: 'F6F2EA',
  paper: 'FFFDF8',
  line: 'E6DDCF',
  coral: 'F05A4F',
  teal: '0D9488',
  navy: '182230',
  gold: 'F4B740',
  mint: 'CDECE5'
};

const slides = [
  { step: 0, chapter: '开场', title: '命令行体验图形化操作', text: '用户不必记命令，也不必反编译找配置文件。常用入口集中在清晰的面板里。' },
  { step: 1, chapter: '开场', title: '用光标完成 AI 代理的启动与管理', text: '安装、打开、配置、聊天，整个流程更像普通桌面软件，而不是开发者工具链。' },
  { step: 2, chapter: '开场', title: '把命令行程体验变成图形化操作', text: '从终端命令到环境变量，众多繁琐配置收拢到一个行云流水的界面。' },
  { step: 3, chapter: '产品定位', title: 'wxl_claw 是什么', text: '它是 OpenClaw 的图形化界面，把核心能力包裏成更易理解、可点击、可管理的产 品体验。' },
  { step: 4, chapter: '产品定位', title: '把核心功能放到清新的面板里', text: '聊天、频道、技能、定时任务、模型和系统设置都有明确入口，用户查一下该往哪里走。' },
  { step: 5, chapter: '产品定位', title: '不用敲代码，直接开聊', text: '下载安装后按引导走完配置，就 可以进入第一章对话。报复留在后台，用户只看见可操作的面板。' },
  { step: 6, chapter: '零配置启动', title: '先解决安装和配置的难点', text: '把 Node、npm、配置文件、环境变量这些容易出错的环节从安装流程里去掉。' },
  { step: 7, chapter: '零配置启动', title: '5 分钟进入第一章对话', text: '通过初始化导向和系统状态提示，让用户快速完成必要设置，减少“装好了但不知道怎么用”的尴尬。' },
  { step: 8, chapter: '零配置启动', title: '设置面板集中管理运行环境', text: '系统状态、启动项、代理、模型等关键配置集中体现，便于检查和调整。' },
  { step: 9, chapter: '聊天体验', title: '像使用聊天软件一样使用 AI 代理', text: '主界面就是对对话窗口，你发一句，它回一句。支持多轮交流、上传文件和常用内容类型。' },
  { step: 10, chapter: '聊天体验', title: 'Markdown、表格、代码和图片都能处理', text: '面向真实工作流，而不是单线条问答。适合写作、调研、资料整理和自动化任务协作。' },
  { step: 11, chapter: '聊天体验', title: '对话可以按项目和标签组织', text: '多个任务不会混在一起，历史记录更容易回看，长期项目也能保持上下文。' },
  { step: 12, chapter: '多渠道', title: '同时运行多个 AI 渠道', text: '不同渠道可以应对不同任务或不同代理， 让自动化工作流各自独立运行。' },
  { step: 13, chapter: '多渠道', title: '为任务配置专门的代理', text: '新闻监测、价格跟综、邮件处理、工作提醒，都可拆分成独立渠道，互不干扰。' },
  { step: 14, chapter: '技能市场', title: '内置技能市场', text: '用户可以直接浏览、安装和管理技能，不需要 Git，也不需要手动处理包管理。' },
  { step: 15, chapter: '技能市场', title: '让代理功能持续扩展', text: '图片、PPT、网页、搜索、工作流等功能都可以按需安装，界面端负责把扩展管理做得更贴心。' },
  { step: 16, chapter: '自动化', title: '基于 Cron 的定时任务', text: '让 AI 代理定时运行：半夜跑、早上跑、按间隔跑，都可以由系统自动触发。' },
  { step: 17, chapter: '自动化', title: '把“提醒我”变成“它自己搞定”', text: '定时检查、自动汇总、持续监控功能可以交给代理，用户只需要看结果。' },
  { step: 18, chapter: '主题与代理', title: '主题跟随系统，视觉统一', text: '浅色、深色、跟统系统都能支持，桌面应用在日常使用里更自然。' },
  { step: 19, chapter: '主题与代理', title: '代理配置适配内网环境', text: '在网络受限或企业内部场景，统一代理配置能显著降低使用门槛。' },
  { step: 20, chapter: '技术栈', title: 'Electron + React 19 + TypeScript', text: '桌面应用的运行能力加 Web 技术栈的开发效率，适合快速迭代和跨平台交付。' },
  { step: 21, chapter: '技术栈', title: '开源项目，欢迎参与', text: '代码全在 GitHub 上，可以 star、提 issue、贡献代码，让产品持续进化。' },
  { step: 22, chapter: '结尾', title: '让更多人真正用得上 AI 代理', text: 'wxl_claw 解决的不是单点功能，而是把 OpenClaw 的能力变成通用工具稳定使用的产 品。' },
  { step: 23, chapter: '结尾', title: '把复杂留给系统，把能力交到用户手里', text: '不用学习命令，不用反编译配置文件。把复杂留给系统，把能力交到用户手里。' }
];

function addFooter(slide, idx) {
  slide.addText('wxl_claw product intro', { x: 0.55, y: 7.05, w: 3.0, h: 0.2, fontSize: 8, color: C.muted, margin: 0 });
  slide.addText(String(idx).padStart(2, '0'), { x: 12.35, y: 6.95, w: 0.45, h: 0.35, fontSize: 9, bold: true, align: 'center', valign: 'mid', color: C.paper, margin: 0, fill: { color: C.navy }, radius: 0.06 });
}

function addTitleSlide() {
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, fill: { color: C.navy }, line: { transparency: 100 } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 2.2, h: 7.5, fill: { color: C.coral }, line: { transparency: 100 } });
  slide.addShape(pptx.ShapeType.rect, { x: 2.2, y: 0, w: 0.18, h: 7.5, fill: { color: C.gold }, line: { transparency: 100 } });
  slide.addText('wxl_claw', { x: 3.0, y: 1.65, w: 7.8, h: 0.9, fontFace: 'Arial Black', fontSize: 48, bold: true, color: C.paper, margin: 0 });
  slide.addText('把 OpenClaw 变成真正好上手的桌面 AI 助手', { x: 3.05, y: 2.75, w: 8.4, h: 0.45, fontSize: 21, color: 'D7F3EF', margin: 0 });
  slide.addText('产品介绍 / 路演汇报', { x: 3.05, y: 5.55, w: 3.4, h: 0.35, fontSize: 13, color: 'F4D18D', margin: 0 });
  slide.addText('基于屏幕录制素材自动整合', { x: 3.05, y: 6.0, w: 4.2, h: 0.3, fontSize: 11, color: 'B7C0CC', margin: 0 });
}

function addOverviewSlide() {
  const slide = pptx.addSlide();
  slide.background = { color: C.cream };
  slide.addText('一眼看懂：wxl_claw 解决什么问题', { x: 0.6, y: 0.48, w: 9.5, h: 0.55, fontSize: 28, bold: true, color: C.ink, margin: 0 });
  const items = [
    ['01', '降低门槛', '把安装、配置、启动从命令行迁到面板界面。'],
    ['02', '统一入口', '聊天、频道、技能、定时任务、模型和系统设置集中管理。'],
    ['03', '持续自动化', 'Cron 与多渠道让 AI 代理可以定时、自动完成任务。'],
    ['04', '可扩展能力', '技能市场让 OpenClaw 的功能可以按需增长。']
  ];
  items.forEach((item, i) => {
    const x = 0.75 + (i % 2) * 6.1;
    const y = 1.55 + Math.floor(i / 2) * 2.15;
    slide.addShape(pptx.ShapeType.roundRect, { x, y, w: 5.45, h: 1.55, rectRadius: 0.08, fill: { color: C.paper }, line: { color: C.line, width: 1 } });
    slide.addShape(pptx.ShapeType.ellipse, { x: x + 0.25, y: y + 0.3, w: 0.7, h: 0.7, fill: { color: i % 2 ? C.teal : C.coral }, line: { transparency: 100 } });
    slide.addText(item[0], { x: x + 0.25, y: y + 0.48, w: 0.7, h: 0.22, fontSize: 10, bold: true, align: 'center', color: 'FFFFFF', margin: 0 });
    slide.addText(item[1], { x: x + 1.15, y: y + 0.28, w: 3.5, h: 0.3, fontSize: 17, bold: true, color: C.ink, margin: 0 });
    slide.addText(item[2], { x: x + 1.15, y: y + 0.75, w: 3.8, h: 0.48, fontSize: 11.5, color: C.muted, breakLine: false, fit: 'shrink', margin: 0 });
  });
  slide.addShape(pptx.ShapeType.rect, { x: 0.6, y: 6.55, w: 12.1, h: 0.02, fill: { color: C.line }, line: { transparency: 100 } });
  slide.addText('核心价值：让更多人不需要成为开发者，也能使用 AI 代理完成真实工作。', { x: 0.65, y: 6.75, w: 10.8, h: 0.25, fontSize: 12, color: C.navy, bold: true, margin: 0 });
  addFooter(slide, 2);
}

function addStoryboardSlide(s, slideIndex) {
  const slide = pptx.addSlide();
  slide.background = { color: C.cream };
  const imgPath = path.join(capturedDir, `step_${String(s.step).padStart(2, '0')}.png`);
  const color = s.step % 3 === 0 ? C.coral : (s.step % 3 === 1 ? C.teal : C.gold);

  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.18, fill: { color }, line: { transparency: 100 } });
  slide.addText(s.chapter, { x: 0.58, y: 0.45, w: 2.2, h: 0.25, fontSize: 10, bold: true, color, margin: 0 });
  slide.addText(s.title, { x: 0.58, y: 0.78, w: 7.4, h: 0.52, fontSize: 24, bold: true, color: C.ink, margin: 0, fit: 'shrink' });
  slide.addText(s.text, { x: 9.55, y: 1.25, w: 2.95, h: 1.65, fontSize: 14.5, color: C.navy, bold: false, breakLine: false, fit: 'shrink', margin: 0.04, valign: 'mid' });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.58, y: 1.55, w: 8.45, h: 4.36, rectRadius: 0.08, fill: { color: 'FFFFFF' }, line: { color: C.line, width: 1 }, shadow: { type: 'outer', color: '000000', opacity: 0.12, blur: 2, angle: 45, distance: 1 } });

  if (fs.existsSync(imgPath)) {
    slide.addImage({ path: imgPath, x: 0.72, y: 1.70, w: 8.17, h: 4.08 });
  } else {
    slide.addText('截图缺失', { x: 0.75, y: 3.35, w: 7.9, h: 0.4, fontSize: 18, color: C.coral, align: 'center' });
  }

  slide.addShape(pptx.ShapeType.roundRect, { x: 9.35, y: 3.35, w: 3.0, h: 1.25, rectRadius: 0.08, fill: { color: C.paper }, line: { color: C.line, width: 1 } });
  slide.addText('演示页面', { x: 9.62, y: 3.72, w: 1.05, h: 0.2, fontSize: 10, color: C.muted, margin: 0 });
  slide.addText(`STEP ${String(s.step + 1).padStart(2, '0')}`, { x: 10.6, y: 3.63, w: 1.22, h: 0.35, fontSize: 16, bold: true, color, align: 'right', margin: 0 });
  slide.addShape(pptx.ShapeType.rect, { x: 9.55, y: 5.15, w: 2.72, h: 0.03, fill: { color: C.line }, line: { transparency: 100 } });
  slide.addText('可用于路演讲解、产品介绍或视频脚本同步演示。', { x: 9.55, y: 5.4, w: 2.7, h: 0.55, fontSize: 10.5, color: C.muted, margin: 0 });
  addFooter(slide, slideIndex);
}

addTitleSlide();
addOverviewSlide();
slides.forEach((s, i) => addStoryboardSlide(s, i + 3));

pptx.writeFile({ fileName: outPath })
  .then(() => {
    const stats = fs.statSync(outPath);
    console.log(`PPTX 生成成功: ${outPath} (${Math.round(stats.size / 1024)}kB, ${slides.length + 2} 页)`);
  })
  .catch(err => { console.error('生成失败:', err); process.exit(1); });