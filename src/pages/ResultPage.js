// import { useLocation } from "react-router-dom";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./ResultPage.css";

// export default function ResultPage() {
//   const { state } = useLocation();
//   const formData = state?.formData || {};
//   const [result, setResult] = useState(null);

//   useEffect(() => {
//     async function fetchResult() {
//       try {
//         const res = await axios.post("http://localhost:5000/api/evaluate", formData);
//         setResult(res.data);
//       } catch (err) {
//         setResult({ error: err.message });
//       }
//     }
//     fetchResult();
//   }, [formData]);

//   return (
//     <div className="result-container">
//       <h1>Evaluation Results</h1>
//       {result ? (
//         <pre>{JSON.stringify(result, null, 2)}</pre>
//       ) : (
//         <p>Evaluating...</p>
//       )}
//     </div>
//   );
// }

import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./ResultPage.css";

export default function ResultPage() {
  const { state } = useLocation();
  const formData = state?.formData || {};
  const [result, setResult] = useState(null);

  useEffect(() => {
    async function fetchResult() {
      try {
        const res = await axios.post("http://localhost:5000/api/evaluate", formData);
        setResult(res.data);
      } catch (err) {
        setResult({ error: err.message });
      }
    }
    fetchResult();
  }, [formData]);

  // Extract evaluation text safely
  const evaluationText =
    result?.candidates?.[0]?.content?.parts?.[0]?.text ||
    result?.text ||
    result?.error ||
    "";

  const lines = evaluationText.split("\n");

  return (
    <div className="result-container">
      <h1>Evaluation Results</h1>
      {evaluationText ? (
        <div className="evaluation-text">
          {lines.map((line, idx) => {
            if (line.startsWith("## ")) {
              return <h2 key={idx}>{line.replace("## ", "")}</h2>;
            } else if (line.startsWith("### ")) {
              return <h3 key={idx}>{line.replace("### ", "")}</h3>;
            } else if (line.startsWith("* ")) {
              return (
                <p key={idx} className="bullet">
                  • {line.replace("* ", "")}
                </p>
              );
            } else {
              return <p key={idx}>{line}</p>;
            }
          })}
        </div>
      ) : (
        <p>Evaluating...</p>
      )}
    </div>
  );
}

