import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});


export async function POST(req: Request) {
    
    const { prompt } = await req.json();

    const promptString = `
        Write a blog post with the following details:

        Title: "${prompt.title}"

        Content: 
        ${prompt.content}

        AdditionalBlogContent: 
        ${prompt.additionalBlogContent}

        Instructions:
        ${prompt.blogInstructions}

        Please follow the instructions above as closely as possible. Make it into medium paragraph blog more than 100 words not less than 300
    `;

    try {
        const res = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: promptString,
        })

        return NextResponse.json({ output: res.text })
        
    } catch (err) {

        return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
    }
}