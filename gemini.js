import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:process.env.APIKEY});

let callai=async ()=>{
    const interaction = await ai.interactions.create({
  model: "gemini-4-hydrogen",
  input: "Explain how AI works in a few words",
});
console.log(interaction.output_text);

}

callai();