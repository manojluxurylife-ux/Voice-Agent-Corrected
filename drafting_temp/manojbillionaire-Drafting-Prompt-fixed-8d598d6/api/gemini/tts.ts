import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { text, lang = "en-US" } = req.body;
    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Missing text" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY not configured" });
    }

    const ai = new GoogleGenAI({ apiKey });

    // Choose a voice based on language
    const voiceName = lang.startsWith("ml") ? "Kore" : "Zephyr";

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-preview-tts",
      contents: [{ role: "user", parts: [{ text }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName } },
        },
      } as any,
    });

    const audioPart = (response as any)?.candidates?.[0]?.content?.parts?.find(
      (p: any) => p.inlineData?.mimeType?.startsWith("audio/")
    );

    if (!audioPart?.inlineData?.data) {
      // Fallback: return empty 204 so client degrades gracefully
      return res.status(204).end();
    }

    const mimeType: string = audioPart.inlineData.mimeType || "audio/wav";
    const audioBuffer = Buffer.from(audioPart.inlineData.data, "base64");

    res.setHeader("Content-Type", mimeType);
    res.setHeader("Content-Length", audioBuffer.length);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(audioBuffer);
  } catch (error: any) {
    console.error("TTS API error:", error);
    // Return 204 so client falls back gracefully rather than crashing
    return res.status(204).end();
  }
}
