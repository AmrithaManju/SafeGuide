import { useState } from "react";
import "./App.css";

function App() {
  const [problem, setProblem] = useState("");
  const [response, setResponse] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const categories = [
    { label: "Medical", icon: "🚑" },
    { label: "Legal", icon: "⚖️" },
    { label: "Mental Health", icon: "🧠" },
    { label: "Safety", icon: "🛡️" },
  ];

  const handleSubmit = () => {
    if (!problem) return;
    setIsAnalyzing(true);
    // Simulating API Call to your Node backend
    setTimeout(() => {
      setResponse("Based on your situation, we recommend contacting the National Helpline at 911/999 immediately. Nearby free clinics have been identified in your area...");
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="dashboard-container">
      {/* Background Decorative Elements */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <main className="glass-panel">
        <header className="hero-section">
          <div className="badge">AI-Powered Support</div>
          <h1 className="main-title">Social Help <span className="gradient-text">Finder</span></h1>
          <p className="description">
            Describe your situation in your own words. Our AI identifies helplines, 
            local services, and immediate steps for your safety.
          </p>
        </header>

        <section className="triage-grid">
          {categories.map((cat) => (
            <button 
              key={cat.label} 
              className="triage-card"
              onClick={() => setProblem(`I need ${cat.label} assistance regarding...`)}
            >
              <span className="triage-icon">{cat.icon}</span>
              <span className="triage-label">{cat.label}</span>
            </button>
          ))}
        </section>

        <div className="input-wrapper">
          <textarea
            className="modern-textarea"
            placeholder="Tell us what's happening... (e.g., 'I'm feeling very low' or 'I witnessed an accident')"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
          />
          <button 
            className={`action-btn ${isAnalyzing ? 'loading' : ''}`} 
            onClick={handleSubmit}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? "Analyzing Situation..." : "Get Immediate Guidance"}
          </button>
        </div>

        {response && (
          <div className="response-area fade-in">
            <div className="response-header">
              <span className="pulse-dot"></span>
              <h3>Recommended Action Plan</h3>
            </div>
            <div className="response-content">
              {response}
            </div>
            <button className="secondary-btn">Find Nearby Services on Map</button>
          </div>
        )}
      </main>
      
      <footer className="footer-note">
        Confidential & Secure • Powered by Gemini AI
      </footer>
    </div>
  );
}

export default App;