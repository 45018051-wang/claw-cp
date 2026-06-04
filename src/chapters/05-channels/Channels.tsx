import { motion, AnimatePresence } from "framer-motion";
import "./Channels.css";

interface Props {
  step: number;
}

export default function Channels({ step }: Props) {
  return (
    <div className="scene-pad ca-stage">
      {/* Step 0: 频道管理截图 */}
      {step === 0 && (
        <motion.div
          className="ca-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="ca-accent">多渠道管理</span>
          <span className="ca-subtitle"> — 同时跑多个 AI 代理，互不干扰</span>
        </motion.div>
      )}

      <AnimatePresence>
        {step === 0 && (
          <motion.div
            className="ca-img-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/频道管理-微信，qq频道.png`}
              alt="频道管理"
              className="ca-screenshot"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 1: 智能体管理截图 */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            className="ca-agents"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="ca-img-row">
              <motion.img
                src={`${import.meta.env.BASE_URL}screenshots/智能体管理界面.png`}
                alt="智能体管理"
                className="ca-screenshot"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              />
              <motion.img
                src={`${import.meta.env.BASE_URL}screenshots/智能体管理界面2.png`}
                alt="智能体管理2"
                className="ca-screenshot"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}