import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "")

export async function POST(request: Request) {
  try {
    const { problemTitle, problemDescription, constraints, userSolution } = await request.json()

    if (!userSolution || userSolution.trim().length === 0) {
      return Response.json({ error: "Solution cannot be empty" }, { status: 400 })
    }

    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      return Response.json({ error: "API key not configured" }, { status: 500 })
    }

    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`

    const evaluationPrompt = `You are an expert system design interviewer. Evaluate the following system design solution STRICTLY and HONESTLY.

Problem: ${problemTitle}
Description: ${problemDescription}
Constraints: ${constraints.join(", ")}

User's Solution:
${userSolution}

IMPORTANT: If the solution is very short (like 1-2 words), rate it LOW. If it's detailed and comprehensive, rate it HIGH.

Provide a detailed evaluation in JSON format with:
1. score (0-100): Overall score - LOW for incomplete solutions, HIGH for comprehensive ones
2. strengths (array of 3-4 key strengths or "N/A" if solution too brief)
3. improvements (array of 3-4 areas for improvement)
4. missing_aspects (array of 2-3 important aspects not covered)
5. feedback (2-3 paragraph constructive feedback)
6. rating (one of: "Excellent", "Good", "Fair", "Needs Improvement")

Return ONLY valid JSON, no additional text.`

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: evaluationPrompt,
              },
            ],
          },
        ],
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`[Gemini API] HTTP ${response.status}:`, errorText)
      throw new Error(`Gemini API Error: ${response.status}`)
    }

    const data = await response.json()

    if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
      throw new Error("Invalid response structure from Gemini API")
    }

    const text = data.candidates[0].content.parts[0].text

    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.error("[Gemini] Response text:", text)
      throw new Error("No valid JSON found in response")
    }

    const evaluation = JSON.parse(jsonMatch[0])

    return Response.json(evaluation)
  } catch (error: any) {
    console.error("[Gemini] Evaluation error:", error?.message || error)
    return Response.json(
      { error: error?.message || "Failed to evaluate solution" },
      { status: 500 }
    )
  }
}
