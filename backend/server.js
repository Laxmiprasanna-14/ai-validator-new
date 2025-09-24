import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/evaluate", async (req, res) => {
  const userData = req.body;

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent",
      {
        contents: [
          {
            parts: [
              {
                text:  `
You are a business evaluator. 
Evaluate the startup idea strictly by scoring on the following factors (0–10 scale, integers only):

1. Market Fit
2. Competition
3. Scalability
4. Financial Feasibility
5. Innovation
6. Team/Execution Potential

Also provide an **Overall Readiness Score** (0–10).

Return the result ONLY in the following JSON format:

{
  "overallAssessment": "Short summary of readiness in plain text",
  "scores": {
    "marketFit": number,
    "competition": number,
    "scalability": number,
    "financialFeasibility": number,
    "innovation": number,
    "teamExecution": number,
    "overallReadiness": number
  },
  "strengths": [ "list of 2–3 key strengths" ],
  "weaknesses": [ "list of 2–3 key weaknesses" ],
  "recommendations": [ "list of 2–3 improvement suggestions" ]
}

Startup Idea: ${JSON.stringify(userData, null, 2)}
`
              }
            ]
          }
        ]
      },
      {
        headers: { "Content-Type": "application/json" },
        params: { key: process.env.GEMINI_API_KEY }
      }
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("✅ Backend running on http://localhost:5000"));
