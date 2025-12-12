"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthFormProps {
  isVisible: boolean;
}

export default function AuthForm({ isVisible }: AuthFormProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", mode, formData);
  };

  const toggleMode = () => {
    setMode(mode === "login" ? "register" : "login");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="relative w-full max-w-md"
          initial={{ opacity: 0, x: -100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -100, scale: 0.9 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
            duration: 0.6,
          }}
        >
          {/* Enhanced Glassmorphism Card with new theme */}
          <motion.div
            className="relative backdrop-blur-xl bg-[#283C46] rounded-2xl p-8 shadow-2xl border border-white/10 overflow-hidden"
            animate={{
              boxShadow: isVisible
                ? [
                    "0 20px 60px rgba(255, 211, 105, 0.15), 0 0 40px rgba(255, 211, 105, 0.1)",
                    "0 20px 60px rgba(255, 211, 105, 0.2), 0 0 40px rgba(255, 211, 105, 0.15)",
                    "0 20px 60px rgba(255, 211, 105, 0.15), 0 0 40px rgba(255, 211, 105, 0.1)",
                  ]
                : "0 20px 60px rgba(0, 0, 0, 0.3)",
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* White overlay for depth */}
            <div className="absolute inset-0 bg-white/5 rounded-2xl pointer-events-none" />

            {/* Enhanced Light Reflection Effect from Lamp */}
            <motion.div
              className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="absolute top-0 left-0 w-full h-40 bg-linear-to-b from-[#FFD369]/20 via-amber-400/10 to-transparent" />
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-[#FFD369]/10 rounded-full blur-3xl" />
            </motion.div>

            {/* Toggle Tabs */}
            <div className="flex gap-2 mb-8 relative bg-[#1B262C]/80 rounded-lg p-1 border border-white/5">
              <motion.div
                className="absolute top-1 bottom-1 left-1 bg-linear-to-r from-[#08D9D6] to-[#00ADB5] rounded-md shadow-lg shadow-[#08D9D6]/30"
                animate={{
                  x: mode === "login" ? 0 : "calc(100% + 0.5rem)",
                  width: mode === "login" ? "calc(50% - 0.5rem)" : "calc(50% - 0.5rem)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              <button
                onClick={() => setMode("login")}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-colors z-10 ${
                  mode === "login" ? "text-[#0B0C10]" : "text-[#EAEAEA]/70 hover:text-[#EAEAEA]"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setMode("register")}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-colors z-10 ${
                  mode === "register" ? "text-[#0B0C10]" : "text-[#EAEAEA]/70 hover:text-[#EAEAEA]"
                }`}
              >
                Register
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  {mode === "register" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Label htmlFor="name" className="text-[#F5F5F5] text-sm font-medium">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="mt-1.5 bg-[#324A53] border-white/10 text-[#F5F5F5] placeholder:text-gray-400 focus:border-[#08D9D6] focus:ring-[#08D9D6]/40 transition-all"
                      />
                    </motion.div>
                  )}

                  <div>
                    <Label htmlFor="email" className="text-[#F5F5F5] text-sm font-medium">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="mt-1.5 bg-[#324A53] border-white/10 text-[#F5F5F5] placeholder:text-gray-400 focus:border-[#08D9D6] focus:ring-[#08D9D6]/40 transition-all"
                    />
                  </div>

                  <div>
                    <Label htmlFor="password" className="text-[#F5F5F5] text-sm font-medium">
                      Password
                    </Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="mt-1.5 bg-[#324A53] border-white/10 text-[#F5F5F5] placeholder:text-gray-400 focus:border-[#08D9D6] focus:ring-[#08D9D6]/40 transition-all"
                    />
                  </div>

                  {mode === "register" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Label htmlFor="confirmPassword" className="text-[#F5F5F5] text-sm font-medium">
                        Confirm Password
                      </Label>
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="mt-1.5 bg-[#324A53] border-white/10 text-[#F5F5F5] placeholder:text-gray-400 focus:border-[#08D9D6] focus:ring-[#08D9D6]/40 transition-all"
                      />
                    </motion.div>
                  )}

                  <motion.div
                    className="pt-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                                          type="submit"

                                          className="w-full bg-linear-to-r from-[#08D9D6] to-[#00ADB5] hover:from-[#0AEDE9] hover:to-[#00C4C1] text-[#0B0C10] font-bold py-3 rounded-lg shadow-lg hover:shadow-[#08D9D6]/60 transition-all duration-300" variant={undefined} size={undefined}                    >
                      {mode === "login" ? "Login" : "Create Account"}
                    </Button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Switch Mode Link */}
              <motion.div
                className="text-center mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-sm text-[#EAEAEA]/70 hover:text-[#08D9D6] transition-colors"
                >
                  {mode === "login" ? (
                    <>
                      Don't have an account?{" "}
                      <span className="font-semibold text-[#08D9D6]">Sign up</span>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <span className="font-semibold text-[#08D9D6]">Sign in</span>
                    </>
                  )}
                </button>
              </motion.div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}