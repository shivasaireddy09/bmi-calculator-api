import { useState, useMemo } from "react";
import axios from "axios";
import "./App.css";

// ---- Design tokens -------------------------------------------------------
const COLORS = {
  bg: "#0F1B1E",
  surface: "#152426",
  surfaceLine: "#233637",
  textPrimary: "#F2F0E9",
  textMuted: "#8FA3A0",
  underweight: "#7CA8E0",
  normal: "#6FBF9B",
  overweight: "#E8A356",
  obese: "#E2645A",
};

const CATEGORY_META = {
  underweight: { label: "Underweight", color: COLORS.underweight },
  "normal weight": { label: "Normal weight", color: COLORS.normal },
  normal: { label: "Normal weight", color: COLORS.normal },
  overweight: { label: "Overweight", color: COLORS.overweight },
  obese: { label: "Obese", color: COLORS.obese },
};

// Scale used to place the needle on the gauge (BMI range shown)
const SCALE_MIN = 14;
const SCALE_MAX = 38;
const BANDS = [
  { from: 14, to: 18.5, color: COLORS.underweight },
  { from: 18.5, to: 25, color: COLORS.normal },
  { from: 25, to: 30, color: COLORS.overweight },
  { from: 30, to: 38, color: COLORS.obese },
];

function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [errorMsg, setErrorMsg] = useState("");

  const heightNum = Number(height);
  const weightNum = Number(weight);
  const isValid =
    height !== "" &&
    weight !== "" &&
    heightNum > 0 &&
    heightNum < 3 &&
    weightNum > 0 &&
    weightNum < 500;

  const needlePercent = useMemo(() => {
    if (!result) return 0;
    const bmi = clamp(Number(result.BMI), SCALE_MIN, SCALE_MAX);
    return ((bmi - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
  }, [result]);

  const categoryMeta = result
    ? CATEGORY_META[result.category?.toLowerCase()] || {
      label: result.category,
      color: COLORS.normal,
    }
    : null;

  async function calculateBMI() {
    if (!isValid || status === "loading") return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const response = await axios.post(
        "https://bmi-calculator-api-9qgi.onrender.com/bmi/",
        { height: heightNum, weight: weightNum }
      );
      setResult(response.data);
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.response?.data?.detail ||
        "Couldn't reach the server. Check your connection and try again."
      );
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") calculateBMI();
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: COLORS.bg,
        color: COLORS.textPrimary,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 16px",
        fontFamily:
          "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* Eyebrow + heading */}
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: COLORS.textMuted,
              marginBottom: 8,
            }}
          >
            Body composition · quick check
          </div>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            BMI calculator
          </h1>
        </div>

        {/* Card */}
        <div
          style={{
            background: COLORS.surface,
            border: "1px solid " + COLORS.surfaceLine,
            borderRadius: 16,
            padding: 24,
          }}
        >
          {/* Height */}
          <label
            htmlFor="height"
            style={{
              display: "block",
              fontSize: 13,
              color: COLORS.textMuted,
              marginBottom: 6,
            }}
          >
            Height (m)
          </label>
          <input
            id="height"
            className="bmi-input"
            type="number"
            inputMode="decimal"
            step="0.01"
            placeholder="e.g. 1.75"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              width: "100%",
              background: COLORS.bg,
              border: "1px solid " + COLORS.surfaceLine,
              borderRadius: 10,
              padding: "12px 14px",
              color: COLORS.textPrimary,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 16,
              marginBottom: 18,
            }}
          />

          {/* Weight */}
          <label
            htmlFor="weight"
            style={{
              display: "block",
              fontSize: 13,
              color: COLORS.textMuted,
              marginBottom: 6,
            }}
          >
            Weight (kg)
          </label>
          <input
            id="weight"
            className="bmi-input"
            type="number"
            inputMode="decimal"
            step="0.1"
            placeholder="e.g. 60"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              width: "100%",
              background: COLORS.bg,
              border: "1px solid " + COLORS.surfaceLine,
              borderRadius: 10,
              padding: "12px 14px",
              color: COLORS.textPrimary,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 16,
              marginBottom: 20,
            }}
          />

          <button
            className="bmi-btn"
            onClick={calculateBMI}
            disabled={!isValid || status === "loading"}
            style={{
              width: "100%",
              background: COLORS.normal,
              color: "#0F1B1E",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              border: "none",
              borderRadius: 10,
              padding: "13px 16px",
              cursor: "pointer",
            }}
          >
            {status === "loading" ? "Calculating…" : "Calculate BMI"}
          </button>

          {status === "error" && (
            <p
              role="alert"
              style={{
                marginTop: 14,
                marginBottom: 0,
                fontSize: 13,
                color: COLORS.obese,
              }}
            >
              {errorMsg}
            </p>
          )}
        </div>

        {/* Result panel */}
        {result && status !== "error" && (
          <div
            className="bmi-panel"
            style={{
              marginTop: 20,
              background: COLORS.surface,
              border: "1px solid " + COLORS.surfaceLine,
              borderRadius: 16,
              padding: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                marginBottom: 18,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 40,
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  {Number(result.BMI).toFixed(1)}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: COLORS.textMuted,
                    marginTop: 4,
                    letterSpacing: "0.05em",
                  }}
                >
                  BMI SCORE
                </div>
              </div>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: categoryMeta.color,
                  textAlign: "right",
                }}
              >
                {categoryMeta.label}
              </div>
            </div>

            {/* Gauge */}
            <div style={{ position: "relative", marginBottom: 8 }}>
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  height: 8,
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                {BANDS.map((band, i) => (
                  <div
                    key={i}
                    style={{
                      width:
                        ((band.to - band.from) / (SCALE_MAX - SCALE_MIN)) * 100 + "%",
                      background: band.color,
                      opacity: 0.85,
                    }}
                  />
                ))}
              </div>
              <div
                className="bmi-needle"
                style={{
                  position: "absolute",
                  top: -4,
                  left: needlePercent + "%",
                  transform: "translateX(-50%)",
                  width: 3,
                  height: 16,
                  borderRadius: 2,
                  background: COLORS.textPrimary,
                  boxShadow: "0 0 0 3px rgba(15,27,30,0.6)",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11,
                color: COLORS.textMuted,
                marginBottom: 20,
              }}
            >
              <span>Underweight</span>
              <span>Normal</span>
              <span>Overweight</span>
              <span>Obese</span>
            </div>

            <div
              style={{
                borderTop: "1px solid " + COLORS.surfaceLine,
                paddingTop: 16,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    color: COLORS.textMuted,
                    marginBottom: 3,
                  }}
                >
                  ADVICE
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.5 }}>
                  {result.advice}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    color: COLORS.textMuted,
                    marginBottom: 3,
                  }}
                >
                  WHY IT MATTERS
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.5 }}>
                  {result.problem}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
