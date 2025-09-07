import { GoogleGenerativeAI } from "@google/generative-ai";
import { analysisResponseSchema, type AnalysisResponse } from "@shared/schema";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);

export async function analyzeResumeText(text: string): Promise<AnalysisResponse> {
  try {
    const systemPrompt = `You are an expert resume analyzer and career coach. 
Analyze the provided resume text and extract structured information. 
Rate the resume on a scale of 1-10 based on:
- Content quality and completeness
- Professional presentation
- Skills relevance
- Experience clarity
- Achievement quantification

Provide specific, actionable feedback for improvement and suggest relevant upskilling opportunities.

Respond with JSON in the exact format specified in the schema.`;

    const userPrompt = `Please analyze this resume text and extract all relevant information:

${text}

Focus on:
1. Personal contact information
2. Technical and soft skills
3. Work experience with quantified achievements
4. Education background
5. Projects and certifications
6. Overall quality assessment
7. Specific improvement recommendations
8. Skills to learn for career advancement`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
    const result = await model.generateContent([systemPrompt, userPrompt]);
    const rawJson = result.response.text();

    if (!rawJson) {
      throw new Error("Empty response from Gemini API");
    }

    const parsedData = JSON.parse(rawJson);
    const validatedData = analysisResponseSchema.parse(parsedData);

    return validatedData;
  } catch (error) {
    console.error("Gemini analysis error:", error);
    throw new Error(`Failed to analyze resume: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}