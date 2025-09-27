import { GoogleGenAI } from "@google/genai";
import { GEMINI_API_KEY } from '../config';

const API_KEY = GEMINI_API_KEY;

if (!API_KEY) {
  console.warn("مفتاح Gemini API غير موجود. سيتم تعطيل ميزات الذكاء الاصطناعي.");
}

let ai: GoogleGenAI | null = null;
if (API_KEY) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
}

const model = "gemini-2.5-flash";

const dialects = ['مصري', 'سعودي', 'إماراتي', 'كويتي', 'عراقي', 'لبناني', 'سوري', 'أردني', 'فلسطيني'];

export const getAICaption = async (): Promise<string> => {
  if (!ai) {
    return "خاصية الذكاء الاصطناعي معطلة. يرجى التأكد من إعداد مفتاح API بشكل صحيح.";
  }
  try {
    const randomDialect = dialects[Math.floor(Math.random() * dialects.length)];
    const prompt = `أنشئ تعليقًا مضحكًا ومكونًا من جملة واحدة فقط لصورة ميم. لا تقم بإضافة أي مقدمات أو شرح، فقط التعليق نفسه. يجب أن يكون باللهجة العربية (${randomDialect}).`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating AI caption:", error);
    return "حدث خطأ أثناء إنشاء التعليق.";
  }
};