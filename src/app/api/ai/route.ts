import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});


export async function POST(req: Request) {
    
    const { prompt } = await req.json();


    const formattedContent = Array.isArray(prompt.content) 
    ? prompt.content.map((item: string, i: number) => `${i + 1}. ${item}`).join("\n") 
    : prompt.content;

    const promptString = `
      Write a blog post in JSON format with the following schema:
      {
        "title": "string",
        "introduction": "string",
        "sections": [
          { "heading": "string", "content": "string" }
        ],
        "conclusion": "string"
      }

      Requirements:
      - Title: "${prompt.title}"
      - Content: 
      ${formattedContent}
      - Additional Content: ${prompt.additionalBlogContent}
      - Introduction + content should be 150 to 300 words in total.
      - Include at least 2 sections.
      - Follow instructions: ${prompt.aiInstructions}
      - Respond ONLY with valid JSON, no extra text.
    `;

    try {
        const res = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: promptString,
        })

        const text = res.candidates?.[0]?.content?.parts?.[0]?.text || "";

        // Clean possible ```json fences
        const cleaned = text.replace(/```json|```/g, "").trim();

        const blogJson = JSON.parse(cleaned);

        return NextResponse.json({output: blogJson});
            
    } catch (err) {

        return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
    }
}

