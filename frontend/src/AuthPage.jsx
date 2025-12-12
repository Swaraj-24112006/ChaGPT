import { useState } from "react";
import { motion } from "framer-motion";
import Lamp from "./components/Lamp";
import AuthForm from "./components/AuthForm";
import "./App.css";   // keep using your CSS

export default function AuthPage() {
  const [isLampOn, setIsLampOn] = useState(false);

  const toggleLamp = () => {
    setIsLampOn(!isLampOn);
  };

  return (
    <div className="app-container">
      {/* Animated Background */}
      <motion.div
        className="animated-background"
        animate={{
          background: isLampOn
            ? "radial-gradient(circle at 35% 25%, rgba(255, 211, 105, 0.18), rgba(255, 211, 105, 0.08) 40%, #1B262C 70%)"
            : "linear-gradient(135deg, #152028, #1B262C, #1A2930)",
        }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      {/* Main Content Container */}
      <div className="main-content">
        {/* Left Side - Lamp */}
        <motion.div
          className="lamp-container"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Lamp isOn={isLampOn} onToggle={toggleLamp} />
        </motion.div>

        {/* Right Side - Auth Form */}
        <motion.div
          className="form-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <AuthForm isVisible={isLampOn} />
        </motion.div>
      </div>

      {/* Enhanced Ambient Particles */}
      {isLampOn && (
        <motion.div
          className="particles-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      )}

      {/* Instructions Overlay */}
      {!isLampOn && (
        <motion.div
          className="instructions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <p className="instruction-text">Pull the rope to illuminate</p>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="instruction-arrow"
          >
            ↑
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
