import { motion, AnimatePresence } from "framer-motion";
import "./Chat.css";

interface Props {
  step: number;
}

const features = [
  { icon: "M", label: "Markdown", sub: "富文本渲染" },
  { icon: "T", label: "表格", sub: "GitHub 风格" },
  { icon: "∑", label: "LaTeX", sub: "数学公式" },
  { icon: "@", label: "@agent", sub: "多代理路由" },
];

export default function Chat({ step }: Props) {
  return (
    <div className="scene-pad ch-stage">
      {/* Step 0: 真·聊天界面截图 */}
      <AnimatePresence>
        {step === 0 && (
          <motion.div
            className="ch-hero"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/聊天界面.png`}
              alt="聊天界面"
              className="ch-screenshot"
            />
            <motion.div
              className="ch-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              实时对话 · Markdown · @agent
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 1: Feature badges */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            className="ch-features"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="ch-features-label">聊天能力</div>
            <div className="ch-features-grid">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  className="ch-feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <div className="ch-feature-icon">{f.icon}</div>
                  <div className="ch-feature-name">{f.label}</div>
                  <div className="ch-feature-sub">{f.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step 2: @agent routing */}
      <AnimatePresence>
        {step === 2 && (
          <motion.div
            className="ch-agent-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="ch-agent-label">@agent 多代理路由</div>
            <div className="ch-agent-input-preview">
              <span className="ch-agent-at">@</span>
              <span className="ch-agent-cursor">|</span>
            </div>
            <div className="ch-agent-dropdown">
              {["写作代理", "编程代理", "数据代理", "邮件代理"].map((name, i) => (
                <motion.div
                  key={name}
                  className="ch-agent-item"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.3 }}
                >
                  <span className="ch-agent-dot" />
                  <span>{name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}