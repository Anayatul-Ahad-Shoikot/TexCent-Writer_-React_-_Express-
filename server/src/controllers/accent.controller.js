import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCESiT-AFR-4PmZOHJIajfeX1a4CDStxdc");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const getAccentedText = async (req, res) => {
  try {
    const { accent, mainText } = req.body;
    if (!accent || !mainText) {
      return res
        .status(400)
        .json({ error: "Accent and content are required." });
    }

    const prompt = `
Take the following text: "${mainText}"

Rewrite it based on the theme: "${accent}".  
1. Transform each sentence to reflect the theme.  
2. You can add extra sentences or details to make the text more interesting.  
3. Keep the original meaning intact, but adapt the tone, style, and imagery to match the theme but keep it short.  
4. Return only the rewritten text — no headings, no explanations, no notes.  
`;

    const result = await model.generateContent(prompt);
    const generatedText = result.response.text().trim();

    res.status(200).json({ generatedText });
  } catch (error) {
    console.log("Failed to get generated Text: ", error);
    res.status(500).json({ error: "Unable to get your accented text." });
  }
};

export default getAccentedText;
