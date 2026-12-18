/**
 * Calls Google's Gemini API from the browser for a simple student demo.
 * For production, move this request to a backend so the API key is never
 * exposed to visitors. The .env.local file is ignored by Git.
 */
export async function summarizeText(text, options = {}) {
  const apiKey = options.apiKey ?? import.meta.env.VITE_GEMINI_API_KEY;
  const fetchImpl = options.fetchImpl ?? fetch;

  if (!text || !text.trim()) {
    throw new Error("Please enter text to summarize.");
  }
  if (!apiKey) {
    throw new Error("API key missing. Add VITE_GEMINI_API_KEY to .env.local.");
  }

  const response = await fetchImpl(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Summarize the following text in 3 to 5 clear bullet points:\n\n${text}` }] }]
      })
    }
  );

  if (!response.ok) {
    throw new Error(`AI service error (${response.status}). Check your API key and try again.`);
  }

  const data = await response.json();
  const result = data?.candidates?.[0]?.content?.parts
    ?.map(part => part.text ?? "")
    .join("\n")
    .trim();

  if (!result) throw new Error("The AI service returned an empty response.");
  return result;
}