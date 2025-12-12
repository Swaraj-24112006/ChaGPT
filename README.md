# AI Chat Web App (ChatGPT-Style)

A full-stack AI chat application inspired by ChatGPT, featuring real-time streaming responses, multi-chat support, and intelligent memory using vector embeddings. The system includes both short-term and long-term memory for enhanced contextual conversations.

---

## 🚀 Features
- ⚡ Real-time AI streaming via Socket.io  
- 💬 Multiple chat threads with persistent history  
- 🧠 Short-Term Memory (STM) for active conversations  
- 🧩 Long-Term Memory (LTM) using vector embeddings  
- 🔍 Semantic search for retrieving relevant past context  
- 🔐 User authentication (Login / Register)  
- 🎨 Modern UI with React + Vite  
- 🗄️ MongoDB database with clean message schema  

---

## 🧠 Memory System

### **Short-Term Memory (STM)**
- Stores the last few messages of the active chat  
- Used directly for generating the next response  
- Not permanently stored  

### **Long-Term Memory (LTM)**
- Every message is embedded and stored inside a vector database  
- Queried using semantic similarity to improve future responses  
- Helps the AI remember older, important information across chats  

---

## 🛠 Tech Stack

### **Frontend**
- React  
- Vite  
- Axios  
- Socket.io-client  

### **Backend**
- Node.js  
- Express  
- Socket.io  
- MongoDB + Mongoose  
- Pinecone (Vector DB)  
- Gemini / OpenAI API  

---


---

## ⚙️ Environment Variables

Create a **.env** inside `/backend`:

1] MONGOOSE_URI

2] JWT_SECRET

3] GeMINI_API_KEY

4] PINECONE_API_KEY

5] PINECONE_INDEX

