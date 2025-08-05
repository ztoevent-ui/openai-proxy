nano chat.js

export default async function handler(req, res) {
  const apiKey = process.env.OPENAI_API_KEY; // Read from Vercel environment variable
  const projectId = process.env.OPENAI_PROJECT_ID; // Read from Vercel environment variable

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "OpenAI-Project": projectId
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.toString() });
  }
}

