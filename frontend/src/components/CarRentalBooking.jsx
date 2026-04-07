import { useState, useEffect, useRef } from "react";

const API_BASE = "http://localhost:3000/api/v1";

// ── Icons ──────────────────────────────────────────────────────────
const CarIcon = () => (
  <svg width="26" height="18" viewBox="0 0 28 20" fill="none">
    <path d="M5.5 8L7.5 3H20.5L22.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <rect x="1" y="8" width="26" height="9" rx="2" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="7" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="21" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M1 12H27" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

// ── Custom Dropdown ────────────────────────────────────────────────
function CustomDropdown({ options, value, onChange, placeholder, loading, disabled }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        type="button"
        disabled={disabled || loading}
        onClick={() => setOpen((p) => !p)}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 12px",
          border: "1.5px solid #d0d5dd", borderRadius: "3px",
          background: disabled ? "#f5f5f5" : "white",
          fontSize: "14px", color: selected ? "#222" : "#888",
          cursor: disabled ? "not-allowed" : "pointer",
          outline: "none",
        }}
      >
        <span>{loading ? "Loading…" : (selected ? selected.label : placeholder)}</span>
        <span style={{ fontSize: "10px", color: "#555", marginLeft: "6px" }}>
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && !loading && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0,
          background: "white", border: "1.5px solid #d0d5dd",
          borderTop: "none", borderRadius: "0 0 3px 3px",
          maxHeight: "240px", overflowY: "auto",
          zIndex: 1000, boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        }}>
          {/* Up scroll indicator */}
          <div style={{ textAlign: "center", padding: "4px 0", color: "#999", fontSize: "11px" }}>▲</div>

          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false); }}
              style={{
                padding: "11px 16px",
                cursor: "pointer",
                fontSize: "14px",
                background: opt.value === value ? "#1565c0" : "white",
                color: opt.value === value ? "white" : "#333",
                borderLeft: opt.value === value ? "4px solid #0d47a1" : "4px solid transparent",
              }}
              onMouseEnter={(e) => {
                if (opt.value !== value) e.currentTarget.style.background = "#f0f4ff";
              }}
              onMouseLeave={(e) => {
                if (opt.value !== value) e.currentTarget.style.background = "white";
              }}
            >
              {opt.label}
            </div>
          ))}

          {/* Down scroll indicator */}
          <div style={{ textAlign: "center", padding: "4px 0", color: "#999", fontSize: "11px" }}>▼</div>
        </div>
      )}
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────
export default function CarRentalBooking() {
  const [activeTab, setActiveTab] = useState("booking");

  // Cities data
  const [cities, setCities] = useState([]);
  const [citiesLoading, setCitiesLoading] = useState(true);

  // Pick-up state
  const [pickUpCity, setPickUpCity]           = useState("");
  const [pickUpLocations, setPickUpLocations] = useState([]);
  const [pickUpLocLoading, setPickUpLocLoading] = useState(false);
  const [pickUpLocation, setPickUpLocation]   = useState("");
  const [pickUpDate, setPickUpDate]           = useState("2026-04-07");
  const [pickUpTime, setPickUpTime]           = useState("08:00 AM");

  // Drop-off state
  const [dropOffCity, setDropOffCity]           = useState("");
  const [dropOffLocations, setDropOffLocations] = useState([]);
  const [dropOffLocLoading, setDropOffLocLoading] = useState(false);
  const [dropOffLocation, setDropOffLocation]   = useState("");
  const [dropOffDate, setDropOffDate]           = useState("2026-04-10");
  const [dropOffTime, setDropOffTime]           = useState("08:00 AM");

  const [apiError, setApiError] = useState("");
  const [formError, setFormError] = useState("");

  // ── Fetch cities on mount ──────────────────────────────────────
  useEffect(() => {
    setCitiesLoading(true);
    fetch(`${API_BASE}/cities`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setCities(data.data);
        else setApiError("Failed to load cities");
      })
      .catch(() => setApiError("Cannot connect to API. Is the server running on port 3000?"))
      .finally(() => setCitiesLoading(false));
  }, []);

  // ── Fetch pick-up locations when city changes ──────────────────
  useEffect(() => {
    if (!pickUpCity) { setPickUpLocations([]); setPickUpLocation(""); return; }
    setPickUpLocLoading(true);
    setPickUpLocation("");
    fetch(`${API_BASE}/locations/by-city/${pickUpCity}`)
      .then((r) => r.json())
      .then((data) => { if (data.success) setPickUpLocations(data.data); })
      .catch(() => setApiError("Failed to load pick-up locations"))
      .finally(() => setPickUpLocLoading(false));
  }, [pickUpCity]);

  // ── Fetch drop-off locations when city changes ─────────────────
  useEffect(() => {
    if (!dropOffCity) { setDropOffLocations([]); setDropOffLocation(""); return; }
    setDropOffLocLoading(true);
    setDropOffLocation("");
    fetch(`${API_BASE}/locations/by-city/${dropOffCity}`)
      .then((r) => r.json())
      .then((data) => { if (data.success) setDropOffLocations(data.data); })
      .catch(() => setApiError("Failed to load drop-off locations"))
      .finally(() => setDropOffLocLoading(false));
  }, [dropOffCity]);

  // ── Helpers ────────────────────────────────────────────────────
  const cityOptions = cities.map((c) => ({ value: c.id, label: c.name }));
  const toLocOptions = (locs) =>
    locs.map((l) => ({
      value: l.id,
      label: l.name,
    }));

  const timeOptions = Array.from({ length: 48 }, (_, i) => {
    const h = Math.floor(i / 2), m = i % 2 === 0 ? "00" : "30";
    const period = h < 12 ? "AM" : "PM";
    const label = `${h === 0 ? 12 : h > 12 ? h - 12 : h}:${m} ${period}`;
    return label;
  });

  const tabs = [
    { id: "booking", label: "Start Booking" },
    { id: "monthly", label: "Monthly Specials" },
    { id: "leasing", label: "Personal Leasing" },
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif", minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#0a4a8a 0%,#1565c0 30%,#1976d2 50%,#2e7d32 80%,#388e3c 100%)", zIndex: 0 }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(ellipse at 80% 60%,rgba(56,142,60,.35) 0%,transparent 60%),radial-gradient(ellipse at 20% 80%,rgba(21,101,192,.3) 0%,transparent 50%)", zIndex: 1 }} />
      {/* Main */}
      <div style={{ position: "relative", zIndex: 10, padding: "32px 60px 80px 80px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ color: "white", fontWeight: 700, fontSize: "22px", marginBottom: "24px", textShadow: "0 2px 8px rgba(0,0,0,.4)", textAlign: "center" }}>
          Free Delivery &amp; Collection On All Monthly Car Rentals - Available 24/7, <span style={{ fontWeight: 400, fontSize: "20px" }}>T&amp;Cs APPLY.</span>
        </div>

        {apiError && (
          <div style={{ background: "#fff3cd", border: "1px solid #ffc107", color: "#856404", padding: "10px 20px", borderRadius: "4px", marginBottom: "16px", fontSize: "14px", maxWidth: "1200px", width: "100%" }}>
            ⚠️ {apiError}
          </div>
        )}

        <div style={{ background: "white", borderRadius: "4px", width: "100%", maxWidth: "1200px", boxShadow: "0 8px 40px rgba(0,0,0,.25)", overflow: "visible" }}>
          {/* Tabs */}
          <div style={{ display: "flex" }}>
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ flex: 1, padding: "12px", border: "none", cursor: "pointer", fontWeight: 700, fontSize: "14px",whiteSpace: "nowrap", background: activeTab === tab.id ? "white" : "#1565c0", color: activeTab === tab.id ? "#111" : "white", outline: "none" }}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form */}
            <div style={{ padding: "20px" }}>

  {/* ================= BOOKING ================= */}
  {activeTab === "booking" && (
    <>
    {formError && (
      <div style={{
        background: "#f8d7da",
        padding: "12px",
        marginBottom: "16px",
        borderRadius: "4px",
        color: "#842029"
      }}>
        {formError}
      </div>
    )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "20px" }}>
                <div>
                  <label style={lbl}>Pick Up City</label>
                  <CustomDropdown
                    options={cityOptions}
                    value={pickUpCity}
                    onChange={setPickUpCity}
                    placeholder="Select"
                    loading={citiesLoading}
                  />
                </div>
                <div>
                  <label style={lbl}>Pick Up Location</label>
                  <CustomDropdown
                    options={toLocOptions(pickUpLocations)}
                    value={pickUpLocation}
                    onChange={setPickUpLocation}
                    placeholder="Select"
                    loading={pickUpLocLoading}
                    disabled={!pickUpCity}
                  />
                </div>
                <div>
                  <label style={lbl}>Pick Up Date</label>
                  <input type="date" value={pickUpDate} onChange={(e) => setPickUpDate(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={lbl}>Pick Up Time</label>
                  <div style={{ position: "relative" }}>
                    <select value={pickUpTime} onChange={(e) => setPickUpTime(e.target.value)} style={{ ...inp, paddingRight: "36px", appearance: "none" }}>
                      {timeOptions.map((t) => <option key={t}>{t}</option>)}
                    </select>
                    <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", fontSize: "14px" }}>🕐</span>
                  </div>
                </div>
              </div>
               {/* Row 2 */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "24px" }}>
                <div>
                  <label style={lbl}>Drop Off City</label>
                  <CustomDropdown
                    options={cityOptions}
                    value={dropOffCity}
                    onChange={setDropOffCity}
                    placeholder="Select"
                    loading={citiesLoading}
                  />
                </div>
                <div>
                  <label style={lbl}>Drop Off Location</label>
                  <CustomDropdown
                    options={toLocOptions(dropOffLocations)}
                    value={dropOffLocation}
                    onChange={setDropOffLocation}
                    placeholder="Select"
                    loading={dropOffLocLoading}
                    disabled={!dropOffCity}
                  />
                </div>
                <div>
                  <label style={lbl}>Drop off Date</label>
                  <input type="date" value={dropOffDate} onChange={(e) => setDropOffDate(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={lbl}>Drop off Time</label>
                  <div style={{ position: "relative" }}>
                    <select value={dropOffTime} onChange={(e) => setDropOffTime(e.target.value)} style={{ ...inp, paddingRight: "36px", appearance: "none" }}>
                      {timeOptions.map((t) => <option key={t}>{t}</option>)}
                    </select>
                    <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", fontSize: "14px" }}>🕐</span>
                  </div>
                </div>
              </div>

              {/* Bottom row */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <button style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", cursor: "pointer", color: "#1565c0", fontWeight: 600, fontSize: "15px", textDecoration: "underline", padding: 0 }}>
                  <CarIcon /> Deliver to me <svg width="10" height="14" viewBox="0 0 10 14" fill="none"><path d="M2 2L8 7L2 12" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
               <button
                      onClick={() => {
                        if (!pickUpCity || !pickUpLocation || !dropOffCity || !dropOffLocation) {
                          setFormError("Please select all required fields");
                          return;
                        }

                        setFormError(""); // clear error

                        // 👉 your actual search logic here
                        console.log("Searching...");
                      }}
                      style={{
                        background: "#1565c0",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        padding: "14px 40px",
                        fontWeight: 700,
                        fontSize: "15px",
                        letterSpacing: "0.08em",
                        borderRadius: "3px"
                      }}
                    >
                      SEARCH
                    </button>
              </div>
    </>
  )}

  {/* ================= MONTHLY ================= */}
  {activeTab === "monthly" && (
    <>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "16px",
        marginBottom: "20px"
      }}>
        <div>
          <label style={lbl}>Pick Up City</label>
          <CustomDropdown
            options={cityOptions}
            value={pickUpCity}
            onChange={setPickUpCity}
            placeholder="Select"
            loading={citiesLoading}
          />
        </div>

        <div>
          <label style={lbl}>Pick Up Location</label>
          <CustomDropdown
            options={toLocOptions(pickUpLocations)}
            value={pickUpLocation}
            onChange={setPickUpLocation}
            placeholder="Select"
            loading={pickUpLocLoading}
            disabled={!pickUpCity}
          />
        </div>

        <div>
          <label style={lbl}>Pick Up Date</label>
          <input type="date" value={pickUpDate} onChange={(e) => setPickUpDate(e.target.value)} style={inputStyle} />
        </div>

        <div>
          <label style={lbl}>Pick Up Time</label>
          <select value={pickUpTime} onChange={(e) => setPickUpTime(e.target.value)} style={inp}>
            {timeOptions.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button style={{
          background: "none",
          border: "none",
          color: "#1565c0",
          fontWeight: 600,
          cursor: "pointer"
        }}>
          <CarIcon /> Deliver to me
        </button>

        <button style={{
          background: "#1565c0",
          color: "white",
          border: "none",
          padding: "12px 30px"
        }}>
          SEARCH
        </button>
      </div>
    </>
  )}

  {/* ================= LEASING ================= */}
{activeTab === "leasing" && (
  <div style={{ textAlign: "center", padding: "40px" }}>
    <h2>Personal Leasing</h2>

    <p style={{ marginTop: "10px", color: "#555" }}>
      Explore flexible leasing plans for individuals
    </p>

    <a
      href="https://pl.thriftyuae.com/"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-block",
        marginTop: "20px",
        background: "#1565c0",
        color: "white",
        padding: "12px 28px",
        textDecoration: "none",
        fontWeight: "600",
        borderRadius: "4px"
      }}
    >
      Explore Leasing
    </a>
  </div>
)}

</div>
        </div>
      </div>
    </div>
  );
}

const lbl = { display: "block", fontWeight: 700, fontSize: "13px", color: "#222", marginBottom: "6px" };
const inp = { width: "100%", padding: "10px 12px", border: "1.5px solid #d0d5dd", borderRadius: "3px", fontSize: "14px", color: "#444", outline: "none", boxSizing: "border-box", background: "white" };
const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "1.5px solid #d0d5dd",
  borderRadius: "3px",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};