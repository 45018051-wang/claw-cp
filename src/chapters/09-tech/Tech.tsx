import { motion, AnimatePresence } from "framer-motion";
import "./Tech.css";

interface Props {
  step: number;
}

const techStack = [
  { layer: "运行时", tech: "Electron 40+", color: "#47848F" },
  { layer: "UI", tech: "React 19", color: "#61DAFB" },
  { layer: "语言", tech: "TypeScript", color: "#3178C6" },
  { layer: "样式", tech: "Tailwind + shadcn/ui", color: "#38bdf8" },
  { layer: "状态", tech: "Zustand", color: "#ffa000" },
  { layer: "构建", tech: "Vite + electron-builder", color: "#646CFF" },
];

export default function Tech({ step }: Props) {
  return (
    <div className="scene-pad te-stage">
      {/* Step 0: 技术栈 */}
      {step === 0 && (
        <motion.div
          className="te-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="te-accent">技术栈</span>
        </motion.div>
      )}

      {/* Step 1: 表格 */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            className="te-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {techStack.map((t, i) => (
              <motion.div
                key={t.tech}
                className="te-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <div className="te-layer">{t.layer}</div>
                <div className="te-tech" style={{ borderLeftColor: t.color }}>
                  {t.tech}
                </div>
              </motion.div>
            ))}
            <motion.div
              className="te-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="te-mit">MIT License</div>
              <div className="te-github">github.com/45018051-wang/claw-cp</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 2: 模型列表截图 */}
      <AnimatePresence>
        {step === 2 && (
          <motion.div
            className="te-img-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/模型列表界面.png`}
              alt="模型列表"
              className="te-screenshot"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}