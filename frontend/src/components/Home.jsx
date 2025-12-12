import { Link } from "react-router-dom";
import { MessageSquare, Sparkles, Zap } from "lucide-react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-background-gradient" />
      
      <main className="home-main-content">
        {/* Logo/Icon */}
        <div className="home-logo-icon">
          <MessageSquare />
        </div>

        {/* Title */}
        <div className="home-title-section">
          <h1 className="home-title">
            AI Chat Assistant
          </h1>
          <p className="home-subtitle">
            Experience the power of conversational AI with our ChatGPT-inspired interface
          </p>
        </div>

        {/* Features */}
        <div className="home-features-grid">
          <div className="feature-card purple">
            <div className="feature-icon-wrapper purple">
              <MessageSquare className="feature-icon purple" />
            </div>
            <h3 className="feature-title">Chat History</h3>
            <p className="feature-description">
              All your conversations saved and easily accessible from the sidebar
            </p>
          </div>

          <div className="feature-card blue">
            <div className="feature-icon-wrapper blue">
              <Sparkles className="feature-icon blue" />
            </div>
            <h3 className="feature-title">Smart Responses</h3>
            <p className="feature-description">
              Get intelligent responses powered by advanced AI technology
            </p>
          </div>

          <div className="feature-card purple">
            <div className="feature-icon-wrapper purple">
              <Zap className="feature-icon purple" />
            </div>
            <h3 className="feature-title">Real-time Chat</h3>
            <p className="feature-description">
              Seamless conversation experience with instant message delivery
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="home-cta-wrapper">
          <Link to="/chat" className="home-cta-link">
            <button className="home-cta-button">
              <MessageSquare />
              Start Chatting Now
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}