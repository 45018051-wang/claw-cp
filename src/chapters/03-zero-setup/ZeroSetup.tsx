import { motion, AnimatePresence } from "framer-motion";
import "./ZeroSetup.css";

interface Props {
  step: number;
}

export default function ZeroSetup({ step }: Props) {
  return (
    <div className="scene-pad zs-stage">
      {/* Step 0: Headline */}
      {step === 0 && (
        <motion.div
          className="zs-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="zs-accent">零设置门槛</span>
          <span className="zs-plain"> — 安装到首次对话只要 5 分钟</span>
        </motion.div>
      )}

      {/* Step 1: 对比文字 */}
      {step === 1 && (
        <motion.div
          className="zs-contrast"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="zs-compare-item zs-hard">
            <div className="zs-compare-badge">传统方式</div>
            <ul className="zs-list">
              <li>安装 Node.js</li>
              <li>配环境变量</li>
              <li>改 YAML 配置文件</li>
              <li>报错？自己 Google</li>
            </ul>
          </div>
          <motion.div
            className="zs-vs"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            VS
          </motion.div>
          <div className="zs-compare-item zs-easy">
            <div className="zs-compare-badge zs-badge-green">wxl_claw</div>
            <ul className="zs-list">
              <li>下载安装包</li>
              <li>点开</li>
              <li>跟着引导走</li>
              <li>Done!</li>
            </ul>
          </div>
        </motion.div>
      )}

      {/* Step 2: 系统设置截图 */}
      {step === 2 && (
        <motion.div
          className="zs-img-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={`${import.meta.env.BASE_URL}screenshots/系统设置界面.png`}
            alt="系统设置"
            className="zs-screenshot"
          />
        </motion.div>
      )}
    </div>
  );
}