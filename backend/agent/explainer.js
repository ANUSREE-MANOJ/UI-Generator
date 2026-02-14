export async function explainer(openai, code) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "Explain layout and component choices clearly."
      },
      { role: "user", content: code }
    ]
  });

  return response.choices[0].message.content;
}
