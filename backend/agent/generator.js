export async function generator(openai, plan, previousCode, components) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
Generate React JSX using ONLY these components:
${components.join(", ")}

Do NOT use div, span, inline styles.
Modify previous code if provided.
Return JSX only.
        `
      },
      {
        role: "user",
        content: `
Plan:
${plan}

Previous Code:
${previousCode || "None"}
        `
      }
    ]
  });

  return response.choices[0].message.content;
}
