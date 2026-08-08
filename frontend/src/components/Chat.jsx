import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import LoadingBubbles from "@/components/LoadingBubbles";
import { Menu, Plus, MessageSquare, Send } from "lucide-react";
import "./Chat.css";
import { socket } from "../socket";
import axios from "axios";

export default function Chat() {



  useEffect(() => {
    // ask for topics immediately when Chat page loads
    socket.emit("chattopics");

    // when backend sends topics
    socket.on("chattopics", (data) => {
      setChatTopics(data);
      console.log("Chat topics received:", data);
    });

    return () => {
      socket.off("chattopics");
    };
  }, []);   // 👈 RUNS ONLY ONCE (CRUCIAL)
  // 👈 RUN ONCE AFTER LOGIN


  const [chatHistory, setChatHistory] = useState([]);
  const [chatTopics, setChatTopics] = useState([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentChatId, setCurrentChatId] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isLoading]);


  //Chat Retriving code :

  // useEffect(() => {

  // }, [currentChatId]); // Runs only when active chat changes


  useEffect(() => {
    socket.on("ai-response", (responseText) => {
      const modelMessage = {
        role: "model",
        parts: [{ text: responseText }]
      };
      setChatHistory(prev => [...prev, modelMessage]);
      setIsLoading(false);
    });

    return () => socket.off("ai-response");
  }, []);


  const simulateModelResponse = async (userMessage) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simple mock responses
    const responses = [
      "That's an interesting question! Let me help you with that.",
      "I understand what you're asking. Here's what I think...",
      "Great question! Based on what you've asked, I would say...",
      "Let me break this down for you in a clear way.",
      "I'm here to help! Regarding your question about that topic..."
    ];

    return responses[Math.floor(Math.random() * responses.length)] + " " +
      "This is a simulated response to demonstrate the chat interface. In a real implementation, this would connect to your backend API.";
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim() || isLoading) return;

    setIsLoading(true);

    // 1️⃣ Prepare user message for UI
    const userMessage = {
      role: "user",
      parts: [{ text: currentMessage }]
    };
    setChatHistory(prev => [...prev, userMessage]);


    let finalChatId = currentChatId;

    // 2️⃣ If it's a new chat → create it BEFORE sending socket message
    if (!currentChatId) {
      const title = currentMessage.slice(0, 30) + (currentMessage.length > 30 ? "..." : "");

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL || "https://chagpt-k6jd.onrender.com"}/api/chat`,
        { title },
        { withCredentials: true }
      );

      finalChatId = res.data.details.id;   // 👈 REAL chatId from backend
      setCurrentChatId(finalChatId);

      const newTopic = {
        id: finalChatId,
        title,
        timestamp: res.data.details.last_updated
      };
      setChatTopics(prev => [newTopic, ...prev]);
    }

    //3️⃣ NOW send socket message (chatid is guaranteed valid now)
    socket.emit("ai-message", {
      chatid: finalChatId,
      message: currentMessage
    });
    // socket.emit("ai", {
    //   chatid: finalChatId,
    //   message: currentMessage
    // });

    setCurrentMessage("");

    // 4️⃣ Listen to AI response ONCE (registered globally, NOT inside this function)
    // Do NOT add socket.on here.

    setIsLoading(false);
  };


  const handleNewChat = () => {
    setChatHistory([]);
    setCurrentChatId(null);
    setCurrentMessage("");
  };

  const handleLoadChat = (topicId) => {
    setCurrentChatId(topicId);   // update UI state

    socket.emit("fetchChats", topicId);   // send topicId directly
    console.log("Request Send");
    socket.once("fetchChatsResponse", (res) => {
      const normalized = res.messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.parts?.[0]?.text || msg.message || "" }],
        userid: msg.userid,
        timestamp: msg.timestamp
      }));
      console.log(normalized);
      setChatHistory(normalized);
    });

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  };


  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-background-gradient" />

      {/* Mobile backdrop overlay */}
      <div
        className={`sidebar-backdrop ${sidebarOpen ? "visible" : ""}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <div className={`chat-sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <button onClick={handleNewChat} className="new-chat-button">
            <Plus className="w-4 h-4" />
            New Chat
          </button>
        </div>

        <div className="sidebar-scroll-area">
          <div className="chat-topics-list">
            {chatTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => handleLoadChat(topic.id)}
                className={`chat-topic-button ${currentChatId === topic.id ? "active" : ""}`}
              >
                <MessageSquare className="chat-topic-icon" />
                <div className="chat-topic-content">
                  <p className="chat-topic-title">{topic.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main-area">
        {/* Header */}
        <div className="chat-header">
          <button
            onClick={toggleSidebar}
            className="menu-button"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="chat-header-title">AI Chat Assistant</h1>
        </div>

        {/* Messages Area */}
        <div ref={scrollRef} className="chat-messages-area">
          {chatHistory.length === 0 && !isLoading && (
            <div className="chat-empty-state">
              <div className="chat-empty-content">
                <div className="chat-empty-icon">
                  <MessageSquare className="w-10 h-10 text-white" />
                </div>
                <h2 className="chat-empty-title">Start a Conversation</h2>
                <p className="chat-empty-description">
                  Send a message to begin chatting with the AI assistant
                </p>
              </div>
            </div>
          )}

          {chatHistory.map((message, index) => (
            <div key={index} className={`message-wrapper ${message.role}`}>
              <div className={`message-bubble ${message.role}`}>
                <p className="message-text">{message.parts[0].text}</p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="loading-bubbles-wrapper">
              <LoadingBubbles />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="chat-input-area">
          <div className="chat-input-container">
            <input
              type="text"
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              disabled={isLoading}
              className="chat-input"
            />
            <button
              onClick={handleSendMessage}
              disabled={!currentMessage.trim() || isLoading}
              className="send-button"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}