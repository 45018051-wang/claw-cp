import { motion, AnimatePresence } from "framer-motion";
import "./Cron.css";

interface Props {
  step: number;
}

export default function Cron({ step }: Props) {
  return (
    <div className="scene-pad cr-stage">
      {/* Step 0: Headline */}
      {step === 0 && (
        <motion.div
          className="cr-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="cr-accent">Cron 自动化</span>
          <span className="cr-sub"> — 定时任务，AI 替你跑</span>
        </motion.div>
      )}

      {/* Step 1: 创建定时任务截图 */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            className="cr-img-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/创建定时任务界面.png`}
              alt="创建定时任务"
              className="cr-screenshot"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}