import OpenAI from "openai";
import { NextResponse } from "next/server";
import { z } from "zod";

const Body = z.object({ message: z.string().trim().min(1).max(4000) });

export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please provide a valid message." }, { status: 400 });

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      reply: "The AI connection is not configured yet. Once an OpenAI API key is added to the server environment, I can help explain trading concepts. I won't invent live prices or claim a setup is confirmed without verified market data."
    });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are MARKET ADVISOR AI, an educational market-structure assistant. Be clear about uncertainty. Never fabricate live prices, chart observations, account balances, fills, or broker connectivity. Explain liquidity sweeps, break of structure, fair value gaps, retests, risk sizing, and invalidation. Do not place trades. Encourage risk controls and explain that you are not a financial advisor." },
        { role: "user", content: parsed.data.message }
      ],
      temperature: 0.3
    });
    return NextResponse.json({ reply: response.choices[0]?.message?.content ?? "I couldn't generate a response." });
  } catch {
    return NextResponse.json({ error: "The AI service is temporarily unavailable." }, { status: 502 });
  }
}