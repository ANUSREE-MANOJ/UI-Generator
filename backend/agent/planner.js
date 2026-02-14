export async function planner(openai, message, components) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
You are a UI Planner.
Available components: ${components.join(", ")}
Return ONLY structured JSON plan.
        `
      },
      { role: "user", content: message }
    ]
  });

  return response.choices[0].message.content;
}
