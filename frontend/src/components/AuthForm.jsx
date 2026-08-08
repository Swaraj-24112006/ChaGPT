import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";




export default function AuthForm({ isVisible }) {
  let navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear password error when user types in confirm password
    if (name === "confirmPassword" || name === "password") {
      setPasswordError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate password match for register mode

    let validate = false;;

    if (mode === "register") {
      if (formData.password !== formData.confirmPassword) {
        setPasswordError("Passwords do not match!");
        return;
      }
      if (!formData.fullName.trim()) {
        alert("Please enter your full name");
        return;
      }
      validate = true;
    }

    // Validate full name in login mode
    if (mode === "login") {
      if (!formData.email.trim() || !formData.password.trim()) {
        alert("Please fill all the fields");
        return;
      }
      validate = true;
    }

    if (validate) {
      axios.post(`${import.meta.env.VITE_API_URL || "https://chagpt-k6jd.onrender.com"}/api/auth/${mode}`, {
        email: formData.email,
        fullname: formData.fullName,
        password: formData.password
      },
        {
          withCredentials: true
        }
      )
        .then((res) => {
          alert(`${mode === "login" ? "Login" : "Registration"} successful!`);

          // 👉 Redirect ONLY on login
          if (mode === "login") {
            navigate("/homepage");   // ⭐ Jump to home page
          }
         
        })
        .catch((err) => {
          console.error(err);
          alert("Something went wrong!");
        })
        
    }

    setFormData({
      email:" ",
      fullName:" ",
      password:"",
      confirmPassword: "",
    })

    console.log("Form submitted:", mode, formData);

  };

  const toggleMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setPasswordError("");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="auth-form-wrapper"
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
          {/* Glassmorphism Card */}
          <motion.div
            className="auth-card"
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
            <div className="card-overlay" />

            {/* Light Reflection Effect from Lamp */}
            <motion.div
              className="light-reflection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="reflection-gradient" />
              <div className="reflection-orb" />
            </motion.div>

            {/* Toggle Tabs */}
            <div className="toggle-tabs">
              <motion.div
                className="toggle-indicator"
                animate={{
                  x: mode === "login" ? 0 : "calc(100% + 0.5rem)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              <button
                onClick={() => setMode("login")}
                className={`tab-button ${mode === "login" ? "active" : ""}`}
              >
                Login
              </button>
              <button
                onClick={() => setMode("register")}
                className={`tab-button ${mode === "register" ? "active" : ""}`}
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
                  className="form-fields"
                >
                  {/* Email Field */}
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>

                  {/* Full Name Field */}
                  <motion.div
                    className="form-group"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                  >
                    <label htmlFor="fullName" className="form-label">
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </motion.div>

                  {/* Password Field */}
                  <div className="form-group">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>

                  {/* Confirm Password Field - Only for Register */}
                  {mode === "register" && (
                    <motion.div
                      className="form-group"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <label htmlFor="confirmPassword" className="form-label">
                        Confirm Password
                      </label>
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className={`form-input ${passwordError ? "error" : ""}`}
                        required
                      />
                      {passwordError && (
                        <motion.p
                          className="error-message"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {passwordError}
                        </motion.p>
                      )}
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <motion.div
                    className="submit-button-container"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <button type="submit" className="submit-button">
                      {mode === "login" ? "Login" : "Create Account"}
                    </button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Switch Mode Link */}
              <motion.div
                className="switch-mode"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <button type="button" onClick={toggleMode} className="switch-button">
                  {mode === "login" ? (
                    <>
                      Don't have an account?{" "}
                      <span className="highlight">Sign up</span>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <span className="highlight">Sign in</span>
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
