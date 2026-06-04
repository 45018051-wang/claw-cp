import { motion, AnimatePresence } from "framer-motion";
import "./Closing.css";

interface Props {
  step: number;
}

export default function Closing({ step }: Props) {
  return (
    <div className="scene-pad cl-stage">
      {step === 0 && (
        <>
          <motion.div
            className="cl-img-wrap"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/欢迎页界面.png`}
              alt="欢迎页"
              className="cl-screenshot"
            />
          </motion.div>
          <motion.div
            className="cl-message"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="cl-line">让更多人用得上 AI 代理</div>
            <div className="cl-line cl-line-sub">不用学命令行</div>
            <div className="cl-line cl-line-sub">不用折腾配置文件</div>
          </motion.div>
        </>
      )}

      {step === 1 && (
        <motion.div
          className="cl-final"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="cl-product">wxl_claw</div>
          <div className="cl-tagline">
            点点鼠标
            <br />
            AI 就成了你的生产力工具
          </div>
          <div className="cl-github">
            github.com/45018051-wang/claw-cp
          </div>
        </motion.div>
      )}
    </div>
  );
}