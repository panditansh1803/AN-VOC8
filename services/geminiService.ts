import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";

// FIX: Initialize GoogleGenAI with the apiKey from environment variables.
// Per guidelines, assume process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

async function researchCase(query: string, jurisdictions: string[]): Promise<GenerateContentResponse> {
    const prompt = `
      Research legal precedents and case law related to: "${query}".
      Focus on the following jurisdictions: ${jurisdictions.join(', ')}.
      Provide a comprehensive summary of your findings, citing the key cases and statutes.
    `;
    // FIX: Use the 'gemini-2.5-flash' model for text generation with Google Search grounding.
    // As per guidelines, this enables grounding with Google Search.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            tools: [{ googleSearch: {} }],
        },
    });
    return response;
}

async function analyzeDocumentText(documentContent: string, fileName: string): Promise<string> {
    const prompt = `
      Analyze the following legal document titled "${fileName}".
      Document content:
      ---
      ${documentContent}
      ---
      Provide a detailed analysis covering the following points:
      1.  **Summary:** A concise overview of the document's purpose and key clauses.
      2.  **Key Entities:** Identify all parties, dates, and important legal terms.
      3.  **Potential Risks & Obligations:** Highlight any potential risks, liabilities, or critical obligations for the involved parties.
      4.  **Recommendations:** Suggest any actions that should be taken.
      
      Format your response in Markdown with clear headings.
    `;
    // FIX: Use 'gemini-2.5-flash' for text generation.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    // FIX: Correctly access the text from the response.
    return response.text;
}

async function estimateLegalCosts(params: { caseSummary: string; location: string; complexity: string }): Promise<string> {
    const { caseSummary, location, complexity } = params;
    const prompt = `
      Provide a detailed cost estimation for a legal case with the following details.
      Break down the costs into categories like lawyer fees, court fees, and other expenses.
      Provide a low, average, and high estimate.
      All figures should be in the local currency of the specified location.

      - **Case Summary:** ${caseSummary}
      - **Geographic Location:** ${location}
      - **Case Complexity:** ${complexity}

      Format the output clearly. Do not use markdown code blocks.
    `;
    // FIX: Use 'gemini-2.5-flash' for text generation.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    // FIX: Correctly access the text from the response.
    return response.text;
}

async function projectCaseTimeline(params: { caseSummary: string; jurisdiction: string; cooperation: string }): Promise<string> {
    const { caseSummary, jurisdiction, cooperation } = params;
    const prompt = `
      Project a realistic timeline for a legal case with the following details.
      Break down the timeline into key phases (e.g., discovery, pre-trial motions, trial, appeal).
      Provide estimated durations for each phase.

      - **Case Summary:** ${caseSummary}
      - **Jurisdiction:** ${jurisdiction}
      - **Assumed Cooperation Level between Parties:** ${cooperation}

      Format the output as a clear timeline. Do not use markdown code blocks.
    `;
    // FIX: Use 'gemini-2.5-flash' for text generation.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    // FIX: Correctly access the text from the response.
    return response.text;
}

async function generateLegalDocument(params: { docType: string; parties: string; facts: string }): Promise<string> {
    const { docType, parties, facts } = params;
    const prompt = `
      Generate a draft of a legal document based on the following information.
      This is a draft for informational purposes only and should be reviewed by a qualified lawyer.

      - **Document Type:** ${docType}
      - **Parties Involved:** ${parties}
      - **Key Facts & Terms:** ${facts}

      Generate the full text of the document. Do not use markdown code blocks.
    `;
    // FIX: Use 'gemini-2.5-flash' for text generation.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    // FIX: Correctly access the text from the response.
    return response.text;
}

// FIX: Added chat creation functionality. The component will manage the chat session state.
function startChat(): Chat {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are an expert legal AI assistant named AN-VOC8. Provide clear, concise, and accurate legal information. When possible, ground your answers in provided search results. Do not provide legal advice.',
        }
    });
}

export const geminiService = {
  researchCase,
  analyzeDocumentText,
  estimateLegalCosts,
  projectCaseTimeline,
  generateLegalDocument,
  startChat,
};
