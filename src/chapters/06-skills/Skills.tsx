import { motion, AnimatePresence } from "framer-motion";
import "./Skills.css";

interface Props {
  step: number;
}

export default function Skills({ step }: Props) {
  return (
    <div className="scene-pad sk-stage">
      {/* Step 0: Headline */}
      {step === 0 && (
        <motion.div
          className="sk-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="sk-accent">技能市场</span>
          <span className="sk-sub"> — 内置技能，点点鼠标就能装</span>
        </motion.div>
      )}

      {/* Step 1: 技能 SKILL 界面截图 */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            className="sk-img-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/技能SKILL界面.png`}
              alt="技能市场"
              className="sk-screenshot"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 2: 已安装 / 未安装 */}
      <AnimatePresence>
        {step === 2 && (
          <motion.div
            className="sk-categories"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="sk-cat-label">技能分类</div>
            <div className="sk-cat-tags">
              {["工具", "创作", "平台", "效率", "金融", "资讯"].map((cat, i) => (
                <motion.div
                  key={cat}
                  className="sk-cat-tag"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                >
                  {cat}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}