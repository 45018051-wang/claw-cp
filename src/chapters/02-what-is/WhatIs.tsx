import { motion, AnimatePresence } from "framer-motion";
import "./WhatIs.css";

interface Props {
  step: number;
}

export default function WhatIs({ step }: Props) {
  return (
    <div className="scene-pad wi-stage">
      {/* Step 0: 产品名称 + 欢迎页截图 */}
      <AnimatePresence>
        {step === 0 && (
          <motion.div
            className="wi-hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/欢迎页界面.png`}
              alt="wxl_claw 欢迎页"
              className="wi-screenshot"
            />
            <motion.div
              className="wi-product-name"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              wxl_claw
            </motion.div>
            <motion.div
              className="wi-product-sub"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              OpenClaw 的桌面界面
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 1: 启动界面截图 */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            className="wi-img-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/启动界面.png`}
              alt="启动界面"
              className="wi-screenshot"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 2: Tagline */}
      <AnimatePresence>
        {step === 2 && (
          <motion.div
            className="wi-tagline"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          >
            <p className="wi-tagline-text">
              强大的技术
              <br />
              <span className="wi-tagline-accent">理应拥有尊重你时间的界面</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}