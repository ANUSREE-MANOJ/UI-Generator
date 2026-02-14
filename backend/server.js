import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const ALLOWED_COMPONENTS = ["Button", "Card", "Navbar", "Modal"];

function planner(message) {
  return {
    intent: message,
    components: ALLOWED_COMPONENTS.filter(c =>
      message.toLowerCase().includes(c.toLowerCase())
    )
  };
}

function generator(plan, previousCode) {
  let elements = [];

  if (plan.components.includes("Navbar")) {
    elements.push(`React.createElement(Navbar, { title: "Dashboard" })`);
  }

  if (plan.components.includes("Card")) {
    elements.push(
      `React.createElement(Card, { title: "Card 1" }, "Sample content")`
    );
    elements.push(
      `React.createElement(Card, { title: "Card 2" }, "More content")`
    );
  }

  if (plan.components.includes("Modal")) {
    elements.push(
      `React.createElement(Modal, { content: "Settings" })`
    );
  }

  if (plan.components.includes("Button")) {
    elements.push(
      `React.createElement(Button, { label: "Click Me" })`
    );
  }

  return `[${elements.join(",")}]`;
}


function explainer(plan) {
  return `Planner detected components: ${plan.components.join(
    ", "
  )}. Generator composed layout using deterministic component system.`;
}

function validate(code) {
  if (!code || typeof code !== "string") return false;

  for (let comp of ALLOWED_COMPONENTS) {
    if (code.includes(`<${comp}`)) {
      return true;
    }
  }

  return false;
}


app.post("/generate", (req, res) => {
  const { message, previousCode } = req.body;

  console.log("Incoming message:", message);

  const plan = planner(message);
  console.log("Plan:", plan);

  const code = generator(plan, previousCode);
  console.log("Generated code:", code);

  const explanation = explainer(plan);
  console.log("Explanation:", explanation);

  res.json({ plan, code, explanation });
});


app.listen(5000, () =>
  console.log("Server running on http://localhost:5000")
);
