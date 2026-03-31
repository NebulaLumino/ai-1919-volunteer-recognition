import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { orgName, recognitionType, volunteerContributions, budget } = await req.json();

  const prompt = `You are an expert in nonprofit volunteer management and recognition. Generate heartfelt, professional volunteer recognition materials based on:

Organization: ${orgName || "N/A"}
Recognition Type: ${recognitionType || "Certificate of Appreciation"}
Volunteer Contributions: ${volunteerContributions || "General service"}
Budget: ${budget || "Digital only"}

Generate appropriate recognition materials:
1. Certificate of Appreciation (formal, printable — include organization name, volunteer name, contribution description, date, signature line)
2. Personalized Thank-You Letter (warm, specific — reference what the volunteer did and why it mattered)
3. Recognition Text for ${recognitionType || "certificate"} (polished version ready to use)
${recognitionType === "Award Ceremony Script" ? "4. MC/Award Ceremony Script (including introduction of volunteer, award reading, closing remarks)" : ""}
${recognitionType === "Milestone Recognition" ? "4. Milestone Achievement Announcement (for hour milestones: 100, 250, 500, 1000 hours)" : ""}
4. Social Media Shoutout (if applicable — platform-optimized, heartwarming, public acknowledgment)

Also include:
- Volunteer Recognition Program Best Practices (how to build a culture of appreciation on ${budget || "any budget"})
- Ideas for low-cost and meaningful recognition beyond certificates
- A volunteer appreciation timeline/calendar for year-round recognition

Tone: Genuine, warm, specific, appreciative. Never generic. Make every volunteer feel like they are truly seen and valued.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
