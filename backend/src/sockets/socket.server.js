//Different Packages 
const { Server } = require("socket.io");
const jwt = require('jsonwebtoken');
const cookie = require('cookie');

//MongoDB Database Model Importing 
const userModel = require('../models/user.model');
const chatModel = require("../models/chat.model");
const messageModel = require('../models/messages.model');

//Services Importing
const { createMemory, queryMemory } = require('../services/vector.service');
const { generateResponse, generateEmbedding } = require('../services/ai.service')

const cors = require('cors');

async function initserver(httpServer) {
    const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
    const io = new Server(httpServer, {
        cors: {
            origin: FRONTEND_URL,
            methods: ["GET", "POST"],
            credentials: true
        }
    });


    io.use(async (socket, next) => {
        const cookies = cookie.parse(socket.handshake.headers?.cookie || '');

        if (!cookies.token) {
            return next(new Error("Authentication Failed:No token provided"));
        }

        try {

            const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);

            const user = await userModel.findById(decoded.id);

            socket.user = user;

            next();


        } catch (err) {
            next(new Error("Authentication Failed:Invalid Token provided"));
        }

    })

    io.on("connection", (socket) => {
        console.log("User Connected id:", socket.id);

        socket.on("ai-message", async (data) => {
            try {
                console.log("AI-MESSAGE:", data);

                // Save user message + embedding in parallel
                const [userMessage, userVector] = await Promise.all([
                    messageModel.create({
                        userid: socket.user._id,
                        chatid: data.chatid,
                        message: data.message,
                        role: "user"
                    }),
                    generateEmbedding(data.message)
                ]);

                // Fetch chat history
                let chathistory = await messageModel.find({ chatid: data.chatid })
                    .sort({ createdAt: 1 })
                    .limit(20)
                    .lean();

                // Convert chat history to model format
                const stm = chathistory.map(m => ({
                    role: m.role,
                    parts: [{ text: m.message }]
                }));

                // Query long-term memory
                const limit = 3;
                const filter = {};

                const memory = await queryMemory(userVector, limit, filter);

                // Build LTM context
                const ltm = [{
                    role: "model",
                    parts: [{
                        text: `
                    Relevant context from long-term memory:
                    ${memory.map(item => item.metadata.content).join("\n")}
                `.trim()
                    }]
                }];

                const fullHistory = [...ltm, ...stm];

                // --------------------------
                //   GET AI RESPONSE SAFELY
                // --------------------------

                const ai = await generateResponse(fullHistory);

                if (!ai.ok) {
                    console.error("AI ERROR:", ai);

                    if (ai.status === 429) {
                        socket.emit("ai-error", {
                            code: 429,
                            message: "AI rate limit / quota exceeded.",
                            retryAfter: ai.retryAfter
                        });

                        socket.emit("ai-response",
                            "The AI service is currently rate-limited. Please try again in a few seconds."
                        );
                    } else {
                        socket.emit("ai-error", {
                            code: ai.status,
                            message: ai.message
                        });

                        socket.emit("ai-response",
                            "The AI service encountered an error. Please try again."
                        );
                    }

                    return; // stop here, do not continue DB writes
                }

                const responseText = ai.text;

                // Save model response + embedding
                const [responseMessage, responseVector] = await Promise.all([
                    messageModel.create({
                        userid: socket.user._id,
                        chatid: data.chatid,
                        message: responseText,
                        role: "model"
                    }),
                    generateEmbedding(responseText)
                ]);

                // Store in Pinecone
                await createMemory(
                    responseVector,
                    metadata = {
                        chatid: data.chatid,
                        userid: socket.user._id,
                        content: responseText
                    },
                    responseMessage._id
                );

                // Send back to frontend
                socket.emit("ai-response", responseText);

            } catch (err) {
                console.error("SERVER ERROR in ai-message:", err);

                socket.emit("ai-error", {
                    code: 500,
                    message: "Internal server error"
                });

                socket.emit("ai-response",
                    "The server encountered an issue. Try again."
                );
            }
        });



        socket.on("chattopics", async () => {
            const chats = await chatModel.find({ user: socket.user._id }).lean();

            const chatTopics = chats.map(chat => ({
                id: chat._id,
                title: chat.title,
                last_updated: chat.lastupdated,
            }));

            socket.emit("chattopics", chatTopics);
        });


        socket.on("ai", async (data) => {
            console.log(data);
            await messageModel.create({
                userid: socket.user._id,
                chatid: data.chatid,
                message: data.message,
                role: "user"
            })
            let responsesample = "Sample Response";
            await messageModel.create({
                userid: socket.user._id,
                chatid: data.chatid,
                message: responsesample,
                role: "model"
            })
            socket.emit("ai", responsesample);
        })

        socket.on("fetchChats", async (chatid) => {
            try {
                if (!chatid) {
                    return socket.emit("fetchChatsResponse", {
                        success: false,
                        error: "Chat ID missing"
                    });
                }

                // 1. Fetch messages from DB
                let messages = await messageModel
                    .find({ chatid: chatid })
                    .sort({ createdAt: 1 })    // Sort oldest → newest
                    .lean();

                // 2. Format messages for frontend
                // --- replace this block in socket.server.js (inside fetchChats) ---
                messages = messages.map(msg => ({
                    _id: msg._id,
                    role: msg.role,
                    // Provide `parts` array so frontend can safely read parts[0].text
                    parts: [{ text: msg.message }],
                    userid: msg.userid,
                    timestamp: msg.createdAt
                }));


                // 3. Send back to frontend
                socket.emit("fetchChatsResponse", {
                    success: true,
                    messages
                });

            } catch (err) {
                console.error("Error fetching chats:", err);
                socket.emit("fetchChatsResponse", {
                    success: false,
                    error: "Server error"
                });
            }
        });





    });

    return io;
}
module.exports = initserver;