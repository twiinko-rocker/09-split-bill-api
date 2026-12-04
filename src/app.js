import express from "express";
import { splitBill } from "./split.js";
import { validateSplitInput } from "./validate.js";

const app = express();
app.use(express.json());

app.post("/split", (req, res) => {
  const validation = validateSplitInput(req.body);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }
  const { total, people, tipPercent } = req.body;
  const amounts = splitBill({ total, people, tipPercent });
  res.status(200).json({ amounts });
});

export default app;