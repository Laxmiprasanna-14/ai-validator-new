import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FormPage.css";

export default function FormPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    idea: "",
    stage: "",
    customer: "",
    market: "",
    competition: "",
    uniqueValue: "",
    problem: "",
    revenue: "",
    marketing: "",
    geography: "",
    team: "",
    tech: "",
    funding: "",
    scalability: "",
    risks: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/results", { state: { formData } });
  };

  return (
    <div className="form-container">
      <h1>Startup Idea Evaluation</h1>
      <p className="step-indicator">Step {step} of 2</p>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div>
            <div className="form-group">
              <label>Project Idea:</label>
              <textarea
                name="idea"
                value={formData.idea}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Stage:</label>
              <input
                name="stage"
                value={formData.stage}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Target Customer:</label>
              <input
                name="customer"
                value={formData.customer}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Market/Industry:</label>
              <input
                name="market"
                value={formData.market}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Competition:</label>
              <input
                name="competition"
                value={formData.competition}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Unique Value Proposition:</label>
              <textarea
                name="uniqueValue"
                value={formData.uniqueValue}
                onChange={handleChange}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="form-group">
              <label>Problem Statement:</label>
              <textarea
                name="problem"
                value={formData.problem}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Revenue Model:</label>
              <input
                name="revenue"
                value={formData.revenue}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Marketing Strategy:</label>
              <textarea
                name="marketing"
                value={formData.marketing}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Target Geography:</label>
              <input
                name="geography"
                value={formData.geography}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Team Strength:</label>
              <input
                name="team"
                value={formData.team}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Technology/Resources:</label>
              <input
                name="tech"
                value={formData.tech}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Funding/Budget:</label>
              <input
                name="funding"
                value={formData.funding}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Scalability:</label>
              <input
                name="scalability"
                value={formData.scalability}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Risks/Challenges:</label>
              <textarea
                name="risks"
                value={formData.risks}
                onChange={handleChange}
              />
            </div>
          </div>
        )}

        <div className="buttons">
          {step > 1 && (
            <button type="button" onClick={() => setStep(step - 1)}>
              Back
            </button>
          )}
          {step < 2 && (
            <button type="button" onClick={() => setStep(step + 1)}>
              Next
            </button>
          )}
          {step === 2 && <button type="submit">Submit</button>}
        </div>
      </form>
    </div>
  );
}
