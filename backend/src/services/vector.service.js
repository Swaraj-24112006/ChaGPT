// Import the Pinecone library
const { Pinecone } = require('@pinecone-database/pinecone')

// Initialize a Pinecone client with your API key
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const chatgptIndex= pc.Index(process.env.PINECONE_INDEX);

async function createMemory( vector, metadata, messageId ) {
    await chatgptIndex.upsert([
        {
            id: String(messageId),
            values: vector,
            metadata: metadata
        }
    ]);
}



async function queryMemory( vector, limit, filter ) {

    const data=await chatgptIndex.query({
        vector: vector,
        topK: limit,
        includeMetadata: true
    })

    return data.matches;
}





module.exports={createMemory,queryMemory};