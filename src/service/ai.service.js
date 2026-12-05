import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

 async function genratecontent(){
const interaction = await ai.interactions.create({
  model: "gemini-4-carbon",
  input: "Explain how AI works in a few words",
});}

console.log(interaction.output_text);