import { useState, useCallback } from "react";

const QR_SIZE = 220;

const SWITCHES = [1, 2, 4, 8, 16, 32, 64];

export default function PokayokeSwitchCalculator() {
  const [switches, setSwitches] = useState({
    1: false, 2: false, 4: false, 8: false, 16: false, 32: false, 64: false,
  });
  const [numberInput, setNumberInput] = useState("");
  const [showQR, setShowQR] = useState(false);

  const currentNumber = SWITCHES.reduce(
    (sum, v) => sum + (switches[v] ? v : 0), 0
  );

  const toggleSwitch = useCallback((val) => {
    setSwitches((prev) => ({ ...prev, [val]: !prev[val] }));
    setNumberInput("");
  }, []);

  const applyNumber = (num) => {
    const ns = {};
    let rem = num;
    for (let i = SWITCHES.length - 1; i >= 0; i--) {
      ns[SWITCHES[i]] = rem >= SWITCHES[i];
      if (rem >= SWITCHES[i]) rem -= SWITCHES[i];
    }
    setSwitches(ns);
  };

  const handleTenkey = useCallback((key) => {
    if (key === "C") {
      resetAll();
      return;
    }
    if (key === "⌫") {
      setNumberInput((prev) => {
        const next = prev.slice(0, -1);
        if (next === "") {
          setSwitches({ 1: false, 2: false, 4: false, 8: false, 16: false, 32: false, 64: false });
          return "";
        }
        const num = Math.min(127, Math.max(0, parseInt(next, 10)));
        applyNumber(num);
        return String(num);
      });
      return;
    }
    setNumberInput((prev) => {
      const raw = (prev + key).replace(/^0+/, "") || key;
      if (raw.length > 3) return prev;
      const num = parseInt(raw, 10);
      if (num > 127) return prev;
      applyNumber(num);
      return String(num);
    });
  }, []);

  const resetAll = () => {
    setSwitches({ 1: false, 2: false, 4: false, 8: false, 16: false, 32: false, 64: false });
    setNumberInput("");
  };

  const onSwitches = SWITCHES.filter((v) => switches[v]);

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerAccent} />
          <div style={styles.headerContent}>
            <h1 style={styles.title}>ポカヨケ スイッチ設定ィィィイイ韋‼</h1>
          </div>
        </div>

        {/* Main display */}
        <div style={styles.displayPanel}>
          <div style={styles.displayLabel}>現在の設定番号</div>
          <div style={styles.displayNumber}>
            {String(currentNumber).padStart(3, "0")}
          </div>
          {currentNumber > 0 && (
            <div style={styles.formula}>
              {onSwitches.map((v, i) => (
                <span key={v}>
                  {i > 0 && <span style={styles.plus}> + </span>}
                  <span style={styles.formulaNum}>{v}</span>
                </span>
              ))}
              <span style={styles.equals}> = </span>
              <span style={styles.formulaResult}>
                {String(currentNumber).padStart(3, "0")}
              </span>
            </div>
          )}
          {currentNumber === 0 && (
            <div style={styles.displayHint}>スイッチを操作するか、番号を入力してください</div>
          )}
        </div>

        {/* Switch Panel — horizontal row like the actual machine */}
        <div style={styles.switchSection}>
          <div style={styles.sectionLabel}>
            <span>⚡ スイッチ操作</span>

          </div>
          <div style={styles.machineFrame}>
            <div style={styles.switchRow}>
              {SWITCHES.map((val) => {
                const isOn = switches[val];
                return (
                  <button
                    key={val}
                    onClick={() => toggleSwitch(val)}
                    style={styles.switchUnit}
                  >
                    <div style={styles.switchNumLabel}>{val}</div>
                    <div style={{
                      ...styles.toggleBody,
                      background: isOn
                        ? "linear-gradient(180deg, #16a34a 0%, #15803d 100%)"
                        : "linear-gradient(180deg, #475569 0%, #334155 100%)",
                      boxShadow: isOn
                        ? "0 0 12px rgba(34,197,94,0.5), inset 0 1px 0 rgba(255,255,255,0.15)"
                        : "inset 0 1px 0 rgba(255,255,255,0.08)",
                    }}>
                      <div style={{
                        ...styles.lever,
                        transform: isOn ? "translateY(-14px)" : "translateY(14px)",
                        background: isOn
                          ? "linear-gradient(180deg, #f1f5f9 0%, #cbd5e1 100%)"
                          : "linear-gradient(180deg, #94a3b8 0%, #64748b 100%)",
                      }} />
                    </div>
                    <div style={{
                      ...styles.indicator,
                      background: isOn ? "#22c55e" : "#1e293b",
                      boxShadow: isOn ? "0 0 8px rgba(34,197,94,0.6)" : "none",
                    }} />
                    <div style={{
                      ...styles.stateLabel,
                      color: isOn ? "#22c55e" : "#64748b",
                    }}>
                      {isOn ? "ON" : "OFF"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Number Input + Tenkey Section */}
        <div style={styles.inputSection}>
          <div style={styles.inputLabel}>🔍 番号から検索</div>
          <div style={styles.tenkeyLayout}>
            <div style={styles.tenkeyGrid}>
              {["1","2","3","4","5","6","7","8","9","C","0","⌫"].map((key) => (
                <button
                  key={key}
                  onClick={() => handleTenkey(key)}
                  style={{
                    ...styles.tenkeyBtn,
                    ...(key === "C" ? styles.tenkeyC : {}),
                    ...(key === "⌫" ? styles.tenkeyDel : {}),
                  }}
                >
                  {key}
                </button>
              ))}
            </div>
            <div style={styles.tenkeyLeft}>
              <div style={styles.tenkeyDisplay}>
                {numberInput || "___"}
              </div>
              <div style={styles.resultGroup}>
                <div style={styles.resultLabel}>ONにするスイッチ</div>
                <div style={styles.chipRow}>
                  {currentNumber > 0 ? onSwitches.map((v) => (
                    <span key={v} style={styles.chip}>{v}</span>
                  )) : (
                    <span style={styles.noChip}>—</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* QR Button — bottom */}
        <div style={styles.qrSection}>
          <button
            onClick={() => setShowQR(true)}
            style={styles.qrToggleBtn}
            aria-label="QRコード"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="1" y="1" width="7" height="7" rx="1" stroke="#94a3b8" strokeWidth="1.5" fill="none"/>
              <rect x="3" y="3" width="3" height="3" fill="#94a3b8"/>
              <rect x="12" y="1" width="7" height="7" rx="1" stroke="#94a3b8" strokeWidth="1.5" fill="none"/>
              <rect x="14" y="3" width="3" height="3" fill="#94a3b8"/>
              <rect x="1" y="12" width="7" height="7" rx="1" stroke="#94a3b8" strokeWidth="1.5" fill="none"/>
              <rect x="3" y="14" width="3" height="3" fill="#94a3b8"/>
              <rect x="12" y="12" width="2" height="2" fill="#94a3b8"/>
              <rect x="16" y="12" width="2" height="2" fill="#94a3b8"/>
              <rect x="12" y="16" width="2" height="2" fill="#94a3b8"/>
              <rect x="16" y="16" width="2" height="2" fill="#94a3b8"/>
              <rect x="14" y="14" width="2" height="2" fill="#94a3b8"/>
            </svg>
          </button>
        </div>

        {/* QR Modal */}
        {showQR && (
          <div style={styles.modalOverlay} onClick={() => setShowQR(false)}>
            <div style={styles.modalBox} onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setShowQR(false)}
                style={styles.modalClose}
              >✕</button>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=${QR_SIZE}x${QR_SIZE}&data=${encodeURIComponent(window.location.href)}`}
                alt="QR Code"
                width={QR_SIZE}
                height={QR_SIZE}
                style={styles.qrImage}
              />
              <div style={styles.qrHint}>スキャンしてアクセス</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0f172a",
    color: "#e2e8f0",
    fontFamily: "'Noto Sans JP', 'Segoe UI', system-ui, sans-serif",
    padding: "16px",
  },
  inner: {
    maxWidth: 860,
    margin: "0 auto",
  },
  header: {
    position: "relative",
    marginBottom: 20,
    borderRadius: 12,
    overflow: "hidden",
    background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
    border: "1px solid #334155",
  },
  headerAccent: {
    height: 4,
    background: "linear-gradient(90deg, #f59e0b, #ef4444, #f59e0b)",
  },
  headerContent: {
    padding: "16px 20px",
  },
  title: {
    margin: 0,
    fontSize: 20,
    fontWeight: 800,
    color: "#f59e0b",
    letterSpacing: 2,
  },
  subtitle: {
    margin: "4px 0 0",
    fontSize: 12,
    color: "#94a3b8",
    letterSpacing: 1,
  },
  displayPanel: {
    textAlign: "center",
    padding: "24px 16px 20px",
    marginBottom: 20,
    borderRadius: 12,
    background: "#020617",
    border: "2px solid #1e293b",
    boxShadow: "inset 0 2px 20px rgba(0,0,0,0.5)",
  },
  displayLabel: {
    fontSize: 11,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 3,
    marginBottom: 6,
  },
  displayNumber: {
    fontSize: 64,
    fontWeight: 900,
    fontFamily: "'Courier New', monospace",
    color: "#22c55e",
    textShadow: "0 0 30px rgba(34,197,94,0.4)",
    lineHeight: 1,
  },
  displayHint: {
    marginTop: 10,
    fontSize: 12,
    color: "#475569",
  },
  formula: {
    marginTop: 10,
    fontSize: 16,
    fontFamily: "'Courier New', monospace",
    color: "#e2e8f0",
  },
  plus: { color: "#64748b" },
  equals: { color: "#64748b", margin: "0 4px" },
  formulaNum: { color: "#38bdf8", fontWeight: 700 },
  formulaResult: { color: "#22c55e", fontWeight: 900, fontSize: 20 },

  /* Switch section */
  switchSection: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 10,
    display: "flex",
    alignItems: "baseline",
    gap: 8,
    color: "#f1f5f9",
  },
  sectionHint: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: 400,
  },
  machineFrame: {
    background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
    border: "2px solid #334155",
    borderRadius: 14,
    padding: "24px 12px 20px",
    boxShadow: "inset 0 2px 8px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.3)",
  },
  switchRow: {
    display: "flex",
    justifyContent: "center",
    gap: 8,
  },
  switchUnit: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    fontFamily: "inherit",
    flex: "1 1 0",
    maxWidth: 90,
  },
  switchNumLabel: {
    fontSize: 15,
    fontWeight: 800,
    fontFamily: "'Courier New', monospace",
    color: "#f59e0b",
    marginBottom: 2,
  },
  toggleBody: {
    width: 40,
    height: 64,
    borderRadius: 8,
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid rgba(255,255,255,0.1)",
    transition: "all 0.2s",
  },
  lever: {
    width: 28,
    height: 22,
    borderRadius: 4,
    transition: "all 0.2s ease",
    boxShadow: "0 2px 4px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.3)",
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    border: "1px solid #334155",
    transition: "all 0.2s",
  },
  stateLabel: {
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: 1,
    transition: "color 0.2s",
  },

  /* Input + Tenkey section */
  inputSection: {
    background: "#1e293b",
    borderRadius: 12,
    padding: 20,
    border: "1px solid #334155",
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 700,
    color: "#f1f5f9",
    letterSpacing: 1,
    marginBottom: 14,
  },
  tenkeyLayout: {
    display: "flex",
    gap: 20,
    alignItems: "flex-start",
  },
  tenkeyLeft: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  tenkeyDisplay: {
    fontSize: 48,
    fontWeight: 900,
    fontFamily: "'Courier New', monospace",
    textAlign: "center",
    color: "#f59e0b",
    background: "#020617",
    border: "2px solid #334155",
    borderRadius: 10,
    padding: "16px 12px",
    letterSpacing: 8,
    textShadow: "0 0 20px rgba(245,158,11,0.3)",
  },
  resultGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  resultLabel: {
    fontSize: 12,
    fontWeight: 700,
    color: "#94a3b8",
    letterSpacing: 1,
  },
  chipRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    display: "inline-block",
    padding: "6px 14px",
    background: "rgba(245,158,11,0.15)",
    color: "#f59e0b",
    borderRadius: 6,
    fontWeight: 800,
    fontSize: 15,
    fontFamily: "'Courier New', monospace",
    border: "1px solid rgba(245,158,11,0.3)",
  },
  noChip: {
    color: "#475569",
    fontSize: 18,
    padding: "6px 0",
  },
  tenkeyGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 8,
    width: 220,
    flexShrink: 0,
  },
  tenkeyBtn: {
    padding: "16px 0",
    fontSize: 22,
    fontWeight: 800,
    fontFamily: "'Courier New', monospace",
    color: "#e2e8f0",
    background: "#0f172a",
    border: "2px solid #334155",
    borderRadius: 10,
    cursor: "pointer",
    transition: "all 0.1s",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  tenkeyC: {
    color: "#ef4444",
    borderColor: "rgba(239,68,68,0.3)",
    background: "rgba(239,68,68,0.08)",
    fontSize: 18,
  },
  tenkeyDel: {
    color: "#94a3b8",
    fontSize: 20,
  },

  /* QR Code */
  qrSection: {
    textAlign: "center",
    marginBottom: 8,
  },
  qrToggleBtn: {
    width: 40,
    height: 40,
    fontSize: 20,
    lineHeight: 1,
    color: "#e2e8f0",
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: "50%",
    cursor: "pointer",
    padding: 0,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modalBox: {
    background: "#1e293b",
    borderRadius: 20,
    border: "1px solid #334155",
    padding: "48px 40px 36px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
    position: "relative",
  },
  modalClose: {
    position: "absolute",
    top: 8,
    right: 12,
    background: "none",
    border: "none",
    color: "#64748b",
    fontSize: 18,
    cursor: "pointer",
    padding: 4,
    lineHeight: 1,
  },
  qrImage: {
    borderRadius: 8,
    background: "#ffffff",
    padding: 8,
  },
  qrHint: {
    fontSize: 14,
    color: "#94a3b8",
    fontWeight: 600,
  },
};
