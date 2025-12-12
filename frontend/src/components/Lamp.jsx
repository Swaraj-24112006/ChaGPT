import { motion } from "framer-motion";

export default function Lamp({ isOn, onToggle }) {
  return (
    <div className="lamp-wrapper">
      {/* Lamp Rope - 35 segments */}
      <div className="rope-container">
        {[...Array(35)].map((_, i) => (
          <motion.div
            key={i}
            className="rope-segment"
            style={{
              transformOrigin: i === 0 ? "top center" : "center",
            }}
            animate={
              isOn
                ? {
                    scaleY: [1, 1.15, 0.95, 1],
                    y: [0, -3, 2, 0],
                  }
                : {
                    rotate: [0, 1, -1, 0],
                  }
            }
            transition={{
              duration: isOn ? 0.8 : 3,
              repeat: isOn ? 0 : Infinity,
              delay: isOn ? i * 0.015 : 0,
              ease: isOn ? [0.34, 1.56, 0.64, 1] : "easeInOut",
            }}
          />
        ))}
        
        {/* Rope Pull Handle */}
        <motion.div
          className="rope-handle"
          onClick={onToggle}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9, y: 15 }}
          animate={
            isOn
              ? { y: [0, 10, -5, 0] }
              : { y: [0, -2, 0] }
          }
          transition={{
            duration: isOn ? 1 : 2.5,
            repeat: isOn ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Lamp Body */}
      <motion.div
        className="lamp-body"
        animate={
          isOn
            ? {
                rotate: [0, -2, 2, 0],
              }
            : {
                rotate: [0, 0.5, -0.5, 0],
              }
        }
        transition={{
          duration: isOn ? 1.5 : 4,
          repeat: isOn ? 2 : Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Lamp Mount */}
        <div className="lamp-mount" />

        {/* Lamp Shade */}
        <div className="lamp-shade" />

        {/* Lamp Bulb with enhanced glow */}
        <motion.div
          className="lamp-bulb"
          animate={{
            opacity: isOn ? [0.9, 1, 0.9] : 0.2,
            scale: isOn ? [1, 1.05, 1] : 1,
          }}
          transition={{
            duration: isOn ? 2 : 0.5,
            repeat: isOn ? Infinity : 0,
            ease: "easeInOut",
          }}
        />

        {/* Enhanced Glow Effects - 3 Layers */}
        {isOn && (
          <>
            <motion.div
              className="lamp-glow glow-layer-1"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0.6, 0.8, 0.6], scale: [1, 1.2, 1] }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="lamp-glow glow-layer-2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0.4, 0.6, 0.4], scale: [1.2, 1.5, 1.2] }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="lamp-glow glow-layer-3"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0.2, 0.4, 0.2], scale: [1.5, 2, 1.5] }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </>
        )}
      </motion.div>
    </div>
  );
}
