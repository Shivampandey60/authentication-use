const { GoogleGenAI } = require("@google/genai");


const ai = new GoogleGenAI({
  API_KEY: process.env.GEMINI_API_KEY
})
  


async function genratecaption(base64ImageFile) {
const  interaction= await ai.interactions.create({
    model: "gemini-4-hydrogen",
   contents : [
        {type: "text", text: "Caption this image."},
        {
            type: "image",
            data: base64ImageFile,
            mime_type: "image/jpeg"
        }
    ]
});
}
console.log(interaction.contents)

module.exports =  genratecaption

