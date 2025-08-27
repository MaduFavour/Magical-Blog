export async function rewriteArticle(originalText) {
  const prompt = `Rewrite the following news article as if it's from a magical newspaper in a whimsical world. Avoid real-world or trademarked names. Use phrases like "ministry of mortals", "council of realms", "enchanted scrolls", and give it a charming tone:\n\n"${originalText}"`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.9
    })
  });

  const data = await res.json();
  console.log("GPT raw response:", JSON.stringify(data, null, 2));


  return data.choices?.[0]?.message?.content || "⚠️ Failed to rewrite article";
}

