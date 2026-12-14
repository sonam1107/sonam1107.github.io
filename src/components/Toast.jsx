import { AnimatePresence, motion } from "motion/react";
import Icon from "./Icon";

export default function Toast({ message }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="flex items-center gap-2 rounded-full bg-text px-5 py-3 text-sm font-medium text-bg shadow-2xl"
          >
            <Icon name="check" size={16} />
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
