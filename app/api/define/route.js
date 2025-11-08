import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
  try {
    const { word, level } = await request.json();

    if (!word) {
      return new Response(JSON.stringify({ error: "No word provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const prompt = `
You are "SimpleDefine", an AI that explains English words in very clear, simple language.
Level: ${level}
Word: ${word}

Output JSON ONLY in this format:
{
  "word": "...",
  "pos": "...",
  "pronunciation": "...",
  "simple": "...",
  "example": "...",
  "related": ["...", "...", "..."]
}
Keep it very short, accurate, and friendly.
    `.trim();

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are SimpleDefine, a helpful dictionary AI." },
        { role: "user", content: prompt },
      ],
      temperature: 0.4,
      max_tokens: 250,
    });

    const text = response.choices[0]?.message?.content || "";
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = {
        word,
        pos: "unknown",
        pronunciation: "",
        simple: text || "No definition found.",
        example: "",
        related: [],
      };
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate definition." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
