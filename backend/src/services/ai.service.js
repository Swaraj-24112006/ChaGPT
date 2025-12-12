const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

async function generateResponse(chathistory) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: chathistory
        });

        return {
            ok: true,
            text: response.text()
        };

    } catch (err) {
        // ---- Parse retry-after if available ----
        let retryAfter = null;
        try {
            const retryInfo = (err.details || []).find(
                d => d['@type']?.includes('RetryInfo')
            );
            if (retryInfo?.retryDelay) {
                const m = /(\d+)s/.exec(retryInfo.retryDelay);
                if (m) retryAfter = parseInt(m[1], 10);
            }
        } catch { }

        // ---- Return structured error to caller ----
        return {
            ok: false,
            status: err.status || 500,
            message: err.message || "AI provider error",
            retryAfter
        };
    }
}


async function generateEmbedding(message) {
    const response = await ai.models.embedContent({
        model: 'gemini-embedding-001',
        contents: message,
        config: {
            outputDimensionality: 768
        }
    });


    return response.embeddings[0].values;

}


module.exports = { generateResponse, generateEmbedding }