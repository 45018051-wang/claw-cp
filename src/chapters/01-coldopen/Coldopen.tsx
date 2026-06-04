import { motion, AnimatePresence } from "framer-motion";
import "./Coldopen.css";

interface Props {
  step: number;
}

export default function Coldopen({ step }: Props) {
  return (
    <div className="scene-pad co-stage">
      {/* Step 0: 欢迎页 + 启动界面 */}
      <AnimatePresence>
        {step === 0 && (
          <motion.div
            className="co-hero co-hero-img"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/欢迎页界面.png`}
              alt="欢迎页"
              className="co-screenshot co-screenshot-main"
            />
            <motion.div
              className="co-kicker co-kicker-in"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              wxl_claw 故事
            </motion.div>
            <motion.h1
              className="co-headline co-headline-over"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              想让 AI 帮你干活？
              <br />
              <span className="co-accent">别再折腾命令行</span>
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 1: 痛点对比文字 */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            className="co-sub"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="co-subtext">
              终端命令 / YAML / 环境变量 / 报错 Google
            </p>
            <div className="co-arrow">↓</div>
            <p className="co-subtext co-highlight">
              点两下鼠标，AI 帮你干活
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 2: 启动引导 vs 以前 */}
      <AnimatePresence>
        {step === 2 && (
          <motion.div
            className="co-comparison"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* 传统方式 */}
            <motion.div
              className="co-terminal-box"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="co-terminal-titlebar">
                <span className="co-terminal-title">Terminal · 以前</span>
              </div>
              <div className="co-terminal-body co-terminal-body-hard">
                <div className="co-hard-step">npm install openclaw</div>
                <div className="co-hard-step">openclaw init</div>
                <div className="co-hard-step">vim config.yaml</div>
                <div className="co-hard-step co-error-line">export OPENAI_API_KEY=...</div>
                <div className="co-hard-step co-error-line">Error: missing dependency</div>
                <div className="co-hard-step co-gray">Google 搜索解决方案...</div>
              </div>
            </motion.div>

            {/* Arrow */}
            <motion.div
              className="co-big-arrow"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              →
            </motion.div>

            {/* wxl_claw 启动界面 */}
            <motion.div
              className="co-gui-box"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <img
                src={`${import.meta.env.BASE_URL}screenshots/启动界面.png`}
                alt="启动引导"
                className="co-screenshot"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}