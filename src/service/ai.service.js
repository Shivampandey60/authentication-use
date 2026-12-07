const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { apiVersion: "v1beta" },
});

async function genratecaption(base64ImageFile) {
  const cleanBase64 = base64ImageFile.replace(/^data:image\/\w+;base64,/, "");

  const interaction = await ai.interactions.create({
    model: "gemini-4-hydrogen",
    system_instruction: "You are a cat. Your name is Neko.",
    input: [
      { type: "text", text: "Caption this image." },
      { type: "image", data: cleanBase64, mime_type: "image/jpeg" },
    ],
  });

  return interaction.output_text;
}

module.exports = genratecaption;
