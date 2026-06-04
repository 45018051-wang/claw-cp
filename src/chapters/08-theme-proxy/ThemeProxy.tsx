import { motion, AnimatePresence } from "framer-motion";
import "./ThemeProxy.css";

interface Props {
  step: number;
}

const themes = [
  { name: "浅色模式", icon: "☀", desc: "明亮清晰" },
  { name: "深色模式", icon: "☾", desc: "护眼舒适" },
  { name: "跟随系统", icon: "⚙", desc: "自动切换" },
];

export default function ThemeProxy({ step }: Props) {
  return (
    <div className="scene-pad tp-stage">
      {/* Step 0: Headline */}
      {step === 0 && (
        <motion.div
          className="tp-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="tp-accent">自适应主题</span>
          <span className="tp-sub"> + 代理配置</span>
        </motion.div>
      )}

      {/* Step 1: 系统设置截图 */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div
            className="tp-img-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}screenshots/系统设置界面.png`}
              alt="系统设置"
              className="tp-screenshot"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}