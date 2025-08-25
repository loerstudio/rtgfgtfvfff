import { NextRequest, NextResponse } from "next/server";

const DEEPSEEK_API_URL = "https://api.deepseek.com/chat/completions";
const MODEL = "deepseek-chat";

export async function POST(req: NextRequest) {
  try {
    const { description, plan } = await req.json();
    if (!description) throw new Error("Missing description");

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) throw new Error("Missing DeepSeek API key");

    const systemPrompt = `You are Copyscale, a luxury-grade copywriting AI for agencies, businesses and freelancers. You speak concise, premium English and avoid fluff. Always return valid JSON only.`;

    const userPrompt = `BUSINESS: ${description}\nPLAN: ${plan}

Generate JSON with these exact fields:
- brand_slogan: luxury slogan (max 8 words)
- instagram_bio: 150 chars max with 1 emoji
- youtube_bio: channel description 1-2 sentences
- facebook_bio: page about 1-2 sentences
- linkedin_headline: 220 chars SEO headline
- linkedin_about: 2-3 sentences about section
- website_seo: {title, meta_description, keywords:[5-8], h1, sections:[4]}
${plan !== 'basic' ? '- blog: {titles:[3], outline:[4], snippet}' : ''}
${plan !== 'basic' ? '- ads: {meta, google, tiktok, pinterest}' : ''}
${plan === 'elite' || plan === 'pro' ? '- emails: {welcome, cold_email, cold_dm}' : ''}

Return ONLY valid JSON.`;

    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      throw new Error(`DeepSeek API error: ${response.status}`);
    }

    const result = await response.json();
    const text = result.choices[0].message.content;

    // Extract JSON from response
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    const jsonStr = jsonStart >= 0 ? text.slice(jsonStart, jsonEnd + 1) : "{}";
    const data = JSON.parse(jsonStr);

    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Unknown error" }, { status: 500 });
  }
}