import { useState } from "react";

const BATTERY_COLORS = {
  high: "#22c55e", mid: "#f59e0b", low: "#ef4444", target: "#60a5fa",
};
function batteryColor(pct) {
  if (pct >= 50) return BATTERY_COLORS.high;
  if (pct >= 40) return BATTERY_COLORS.mid;
  return BATTERY_COLORS.low;
}

function BatteryBar({ pct, isTarget }) {
  const color = isTarget ? BATTERY_COLORS.target : batteryColor(pct);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 54, height: 20, border: `2px solid ${color}44`, borderRadius: 4, position: "relative", background: "#0f172a", display: "flex", alignItems: "center", padding: "2px", flexShrink: 0 }}>
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 2, background: color, opacity: 0.9 }} />
        <div style={{ position: "absolute", right: -5, top: "50%", transform: "translateY(-50%)", width: 4, height: 9, background: color + "88", borderRadius: "0 2px 2px 0" }} />
      </div>
      <span style={{ color, fontWeight: 700, fontSize: 12, minWidth: 32 }}>{pct}%</span>
    </div>
  );
}

function Badge({ children, color }) {
  const styles = {
    green: { background: "#052e16", color: "#4ade80" }, yellow: { background: "#422006", color: "#fbbf24" },
    blue: { background: "#0c1a2e", color: "#60a5fa" }, red: { background: "#450a0a", color: "#f87171" },
    gray: { background: "#1f2937", color: "#9ca3af" }, orange: { background: "#431407", color: "#fb923c" },
    teal: { background: "#042f2e", color: "#2dd4bf" },
  };
  const s = styles[color] || styles.gray;
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 9999, fontSize: 11, fontWeight: 600, ...s }}>{children}</span>;
}

function ChargerSlots({ slots, totalUnits }) {
  return (
    <div style={{ marginTop: 10, padding: "10px 12px", background: "#050d14", borderRadius: 8, border: "1px solid #0f2133" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ color: "#4b5563", fontSize: 10, letterSpacing: 1, fontWeight: 700 }}>SPKLU TERSEDIA</div>
        <div style={{ background: "#0c1a2e", border: "1px solid #1e3a5f", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 800, color: "#60a5fa", display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 13 }}>⚡</span>{totalUnits} unit total
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {slots.map((sl, i) => {
          const isUltra = sl.kw >= 150;
          const isFast = sl.kw >= 50 && sl.kw < 150;
          const dotColor = isUltra ? "#c084fc" : isFast ? "#f59e0b" : "#60a5fa";
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: dotColor, flexShrink: 0, boxShadow: `0 0 5px ${dotColor}88` }} />
              <div style={{ width: 66, color: dotColor, fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{sl.type} {sl.kw} kW</div>
              <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                {Array.from({ length: sl.count }).map((_, j) => (
                  <div key={j} style={{ width: 20, height: 20, borderRadius: 4, background: dotColor + "22", border: `1px solid ${dotColor}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: dotColor, fontWeight: 700 }}>{j + 1}</div>
                ))}
              </div>
              <div style={{ color: "#6b7280", fontSize: 11, marginLeft: "auto", flexShrink: 0 }}>×{sl.count}</div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 9, color: "#374151", flexWrap: "wrap" }}>
        <span><span style={{ color: "#c084fc" }}>●</span> Ultra-fast ≥150 kW</span>
        <span><span style={{ color: "#f59e0b" }}>●</span> Fast 50–149 kW</span>
        <span><span style={{ color: "#60a5fa" }}>●</span> Medium / AC</span>
      </div>
    </div>
  );
}

// ─── STOP DATA ────────────────────────────────────────────────────────────────
const goStops = [
  { id: "g0", label: "Jakarta", sublabel: "Titik awal — charge penuh 100%", km: 0, arrive: 100, chargeTo: null, charger: null, chargeMin: null, legKm: 0, type: "start", crowd: null, totalUnits: null, chargerSlots: null, tips: "Charge full via AC home charger (7 kW) semalaman. Berangkat SEBELUM pkl 09:00." },
  { id: "g1", label: "Rest Area KM 207A", sublabel: "Tol Palikanci — Cirebon (Travoy + PLN)", km: 207, arrive: 43, chargeTo: 90, charger: "DC 100 kW", chargeMin: "~23 menit", legKm: 207, type: "charge", crowd: "sedang", totalUnits: 7, chargerSlots: [{ type: "DC", kw: 100, count: 2 }, { type: "DC", kw: 50, count: 2 }, { type: "DC", kw: 24, count: 2 }, { type: "AC", kw: 24, count: 1 }], tips: "Tiba 43% ✓. Charge ke 90% — bukan 100%, supaya tiba di KM 379A di 42%." },
  { id: "g2", label: "Rest Area KM 379A", sublabel: "Tol Batang–Semarang — Alas Roban", km: 379, arrive: 42, chargeTo: 100, charger: "DC 200 kW → car max 115 kW", chargeMin: "~30 menit", legKm: 172, type: "charge", crowd: "ramai", totalUnits: 10, chargerSlots: [{ type: "DC", kw: 200, count: 2 }, { type: "DC", kw: 100, count: 2 }, { type: "DC", kw: 66, count: 2 }, { type: "AC", kw: 22, count: 2 }, { type: "AC", kw: 7, count: 2 }], tips: "SPKLU terlengkap Trans-Jawa! Charge ke 100% — leg 196 km berikutnya butuh penuh. Pantau PLN Mobile." },
  { id: "g3", label: "Rest Area KM 575A", sublabel: "Tol Solo–Ngawi (Travoy) — Quick Stop", km: 575, arrive: 46, chargeTo: 60, charger: "DC 100 kW", chargeMin: "~7–10 menit", legKm: 196, type: "charge", crowd: "sepi", totalUnits: 7, chargerSlots: [{ type: "DC", kw: 100, count: 2 }, { type: "DC", kw: 50, count: 3 }, { type: "AC", kw: 22, count: 2 }], tips: "QUICK STOP ~7–10 menit, top-up ke 60% saja (positioning stop agar tiba KM 626A di 46%)." },
  { id: "g4", label: "Rest Area KM 626A", sublabel: "Tol Ngawi–Kertosono (Saradan) — Ultra Fast", km: 626, arrive: 46, chargeTo: 100, charger: "DC 200 kW → car max 115 kW", chargeMin: "~28 menit", legKm: 51, type: "charge", crowd: "sepi", totalUnits: 4, chargerSlots: [{ type: "DC", kw: 200, count: 2 }, { type: "DC", kw: 25, count: 1 }, { type: "AC", kw: 22, count: 1 }], tips: "Stop terakhir! Tiba 46% ✓. Charge ke 100% — hanya ~32 km ke Tembelang, tiba ~91%." },
  { id: "g5", label: "Pintu Tol Tembelang, Jombang", sublabel: "Tujuan — tiba dengan ~91% baterai", km: 658, arrive: 91, chargeTo: null, charger: null, chargeMin: null, legKm: 32, type: "end", crowd: null, totalUnits: null, chargerSlots: null, tips: "Tiba 91% — nyaman untuk lanjut ke mana pun di Jombang." },
];

const backStops = [
  { id: "b0", label: "Jombang", sublabel: "Titik awal balik — charge penuh 100%", km: 670, arrive: 100, chargeTo: null, charger: null, chargeMin: null, legKm: 0, type: "start", crowd: null, totalUnits: null, chargerSlots: null, tips: "Charge penuh semalam. One-way arus balik 23–29 Mar, pkl 12:00 dari KM 421 → Jakarta." },
  { id: "b1", label: "Rest Area KM 487B", sublabel: "Tol Semarang–Solo — Stop Pertama", km: 487, arrive: 49, chargeTo: 75, charger: "DC 50 kW", chargeMin: "~23 menit", legKm: 183, type: "charge", crowd: "sedang", totalUnits: 1, chargerSlots: [{ type: "DC", kw: 50, count: 1 }], tips: "Tiba 49% ✓. PERHATIAN: hanya 1 unit! Charge HANYA ke 75%. Alternatif: KM 444B (~43 km lebih jauh)." },
  { id: "b2", label: "Rest Area KM 389B", sublabel: "Tol Batang–Semarang (Travoy)", km: 389, arrive: 48, chargeTo: 100, charger: "DC 100 kW", chargeMin: "~29 menit", legKm: 98, type: "charge", crowd: "sedang", totalUnits: 9, chargerSlots: [{ type: "DC", kw: 100, count: 3 }, { type: "DC", kw: 50, count: 3 }, { type: "AC", kw: 22, count: 2 }, { type: "AC", kw: 7, count: 1 }], tips: "Tiba 48% ✓. 9 unit tersedia. Charge ke 100%, leg ke KM 208B panjang (181 km)." },
  { id: "b3", label: "Rest Area KM 208B", sublabel: "Tol Palikanci — Stop Terakhir", km: 208, arrive: 50, chargeTo: 100, charger: "DC 50 kW", chargeMin: "~45 menit", legKm: 181, type: "charge", crowd: "sedang", totalUnits: 4, chargerSlots: [{ type: "DC", kw: 50, count: 2 }, { type: "DC", kw: 24, count: 2 }], tips: "Stop terakhir! Tiba 50% ✓. Charge ke 100% — Jakarta tinggal 208 km, tiba ~42%." },
  { id: "b4", label: "Jakarta", sublabel: "Tiba — baterai ~42%", km: 0, arrive: 42, chargeTo: null, charger: null, chargeMin: null, legKm: 208, type: "end", crowd: null, totalUnits: null, chargerSlots: null, tips: "Tiba dengan 42% baterai. Charge di rumah via AC 7 kW semalaman." },
];

// ─── FULL SPKLU LIST ──────────────────────────────────────────────────────────
// lane: "A" = arah Surabaya (Jakarta→Sby), "B" = arah Jakarta (Sby→Jkt), "AB" = keduanya
// units: total nozel, null = tidak ada data
// ultra: punya charger ≥150 kW, fast: punya DC ≥50 kW

const ALL_SPKLU = [
  {
    section: "Tol Jakarta–Cikampek",
    sectionKm: "KM 0–62",
    color: "#1e3a5f",
    items: [
      { km: "6", lane: "B", units: null, fast: true, ultra: true, label: "AC 22 kW · DC 25 kW · DC 200 kW" },
      { km: "19A", lane: "A", units: null, fast: true, ultra: false, label: "DC 50 kW · DC 24 kW" },
      { km: "19B", lane: "B", units: null, fast: true, ultra: false, label: "DC 50 kW · DC 24 kW" },
      { km: "39A", lane: "A", units: null, fast: true, ultra: false, label: "DC 50 kW" },
      { km: "42B", lane: "B", units: null, fast: true, ultra: false, label: "DC 50 kW" },
      { km: "57A", lane: "A", units: null, fast: true, ultra: true, label: "AC 22 kW · DC 50 kW · DC 200 kW (Shell)" },
      { km: "62B", lane: "B", units: null, fast: true, ultra: true, label: "AC 22 kW · DC 50 kW · DC 200 kW (Shell)" },
    ],
  },
  {
    section: "Tol Palikanci",
    sectionKm: "KM 207–208",
    color: "#78350f",
    items: [
      { km: "207A", lane: "A", units: 7, fast: true, ultra: false, label: "DC 24 kW · DC 50 kW · DC 100 kW · AC 24 kW" },
      { km: "208B", lane: "B", units: 4, fast: true, ultra: false, label: "DC 24 kW · DC 50 kW" },
    ],
  },
  {
    section: "Tol Kanci–Pejagan",
    sectionKm: "KM 228–229",
    color: "#134e4a",
    items: [
      { km: "228A", lane: "A", units: 8, fast: true, ultra: false, label: "DC fast charging" },
      { km: "229B", lane: "B", units: 13, fast: true, ultra: false, label: "DC fast charging" },
    ],
  },
  {
    section: "Tol Pejagan–Pemalang",
    sectionKm: "KM 252–294",
    color: "#064e3b",
    items: [
      { km: "252A", lane: "A", units: 3, fast: true, ultra: false, label: "DC fast charging" },
      { km: "260B", lane: "B", units: 2, fast: true, ultra: false, label: "DC fast charging · Voltron" },
      { km: "275A", lane: "A", units: 6, fast: true, ultra: false, label: "DC fast charging" },
      { km: "282B", lane: "B", units: 2, fast: true, ultra: false, label: "DC fast charging" },
      { km: "287A", lane: "A", units: 2, fast: true, ultra: false, label: "DC fast charging" },
      { km: "294B", lane: "B", units: 3, fast: true, ultra: false, label: "DC fast charging" },
    ],
  },
  {
    section: "Tol Pemalang–Batang",
    sectionKm: "KM 319–338",
    color: "#1e1b4b",
    items: [
      { km: "319B", lane: "B", units: 7, fast: true, ultra: false, label: "DC fast charging" },
      { km: "338A", lane: "A", units: 3, fast: true, ultra: false, label: "DC fast charging" },
    ],
  },
  {
    section: "Tol Batang–Semarang",
    sectionKm: "KM 360–391",
    color: "#44403c",
    items: [
      { km: "360B", lane: "B", units: 4, fast: true, ultra: false, label: "DC 50 kW" },
      { km: "379A", lane: "A", units: 10, fast: true, ultra: true, label: "DC 66 kW · DC 100 kW · 2× DC 200 kW · AC 7,4 kW · AC 22 kW" },
      { km: "389B", lane: "B", units: 9, fast: true, ultra: false, label: "DC 50 kW · DC 100 kW · AC 7,4 kW · AC 22 kW" },
      { km: "391A", lane: "A", units: 2, fast: true, ultra: false, label: "DC 50 kW" },
    ],
  },
  {
    section: "Tol Semarang A/B/C",
    sectionKm: "KM 424",
    color: "#292524",
    items: [
      { km: "424B", lane: "B", units: 2, fast: true, ultra: false, label: "DC 50 kW" },
    ],
  },
  {
    section: "Tol Semarang–Solo",
    sectionKm: "KM 429–487",
    color: "#27272a",
    items: [
      { km: "429A", lane: "A", units: 1, fast: true, ultra: false, label: "DC 50 kW" },
      { km: "439A", lane: "A", units: null, fast: true, ultra: false, label: "DC 50 kW" },
      { km: "444B", lane: "B", units: null, fast: true, ultra: true, label: "DC 50 kW · DC 200 kW" },
      { km: "456A", lane: "A", units: 1, fast: false, ultra: false, label: "AC 7,4 kW" },
      { km: "456B", lane: "B", units: 1, fast: false, ultra: false, label: "AC 7,4 kW" },
      { km: "487A", lane: "A", units: 1, fast: true, ultra: false, label: "DC 50 kW" },
      { km: "487B", lane: "B", units: 1, fast: true, ultra: false, label: "DC 50 kW" },
    ],
  },
  {
    section: "Tol Solo–Ngawi",
    sectionKm: "KM 519–575",
    color: "#1c1917",
    items: [
      { km: "519A", lane: "A", units: 3, fast: true, ultra: false, label: "DC 24 kW · DC 50 kW · Starvo" },
      { km: "519B", lane: "B", units: 3, fast: true, ultra: false, label: "DC 24 kW · DC 50 kW" },
      { km: "538A", lane: "A", units: 3, fast: true, ultra: false, label: "DC 22 kW · DC 50 kW" },
      { km: "538B", lane: "B", units: 3, fast: true, ultra: false, label: "DC 22 kW · DC 50 kW" },
      { km: "575A", lane: "A", units: 7, fast: true, ultra: false, label: "DC 50 kW · DC 100 kW · AC 22 kW" },
      { km: "575B", lane: "B", units: 6, fast: true, ultra: false, label: "DC 50 kW · DC 100 kW · AC 22 kW" },
    ],
  },
  {
    section: "Tol Ngawi–Kertosono",
    sectionKm: "KM 597–626",
    color: "#1a1a2e",
    items: [
      { km: "597A", lane: "A", units: 6, fast: true, ultra: false, label: "DC 22 kW · DC 50 kW · DC 100 kW · AC 22 kW" },
      { km: "597B", lane: "B", units: 2, fast: true, ultra: false, label: "DC 22 kW · DC 50 kW" },
      { km: "626A", lane: "A", units: 4, fast: true, ultra: true, label: "DC 25 kW · 2× DC 200 kW · AC 22 kW" },
      { km: "626B", lane: "B", units: 4, fast: true, ultra: true, label: "DC 25 kW · 2× DC 200 kW · AC 22 kW" },
    ],
  },
  {
    section: "Tol Jombang–Mojokerto",
    sectionKm: "KM 678–695",
    color: "#172554",
    items: [
      { km: "678A", lane: "A", units: 1, fast: true, ultra: false, label: "DC fast charging" },
      { km: "678B", lane: "B", units: 1, fast: true, ultra: false, label: "DC fast charging (Teras Dipa)" },
      { km: "695A", lane: "A", units: 1, fast: true, ultra: false, label: "DC fast charging" },
      { km: "695B", lane: "B", units: 1, fast: true, ultra: false, label: "DC fast charging" },
    ],
  },
  {
    section: "Tol Surabaya–Mojokerto",
    sectionKm: "KM 725–726",
    color: "#1e3a5f",
    items: [
      { km: "725A", lane: "A", units: 5, fast: true, ultra: false, label: "DC 50 kW · DC 100 kW · AC 22 kW" },
      { km: "726B", lane: "B", units: 2, fast: true, ultra: false, label: "DC 50 kW" },
    ],
  },
  {
    section: "Tol Surabaya–Gempol",
    sectionKm: "KM 753–754",
    color: "#0c4a6e",
    items: [
      { km: "753B", lane: "B", units: 1, fast: true, ultra: false, label: "DC 50 kW" },
      { km: "754A", lane: "A", units: 1, fast: true, ultra: false, label: "DC 50 kW · Starvo" },
    ],
  },
];

const RECOMMENDED_KM = ["207A", "379A", "575A", "626A", "487B", "389B", "208B"];

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function ChargeDiagram({ arrive, chargeTo }) {
  if (!chargeTo) return null;
  const inRange = arrive >= 40 && arrive <= 50;
  return (
    <div style={{ marginTop: 10, padding: "10px 12px", background: "#070d1a", borderRadius: 8, border: "1px solid #1e2d3d" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "#4b5563", fontSize: 9, letterSpacing: 1, marginBottom: 3 }}>TIBA</div>
          <BatteryBar pct={arrive} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <div style={{ color: "#22c55e", fontSize: 18 }}>→</div>
          <div style={{ background: inRange ? "#052e16" : "#450a0a", border: `1px solid ${inRange ? "#166534" : "#7f1d1d"}`, borderRadius: 4, padding: "1px 6px", fontSize: 9, fontWeight: 700, color: inRange ? "#4ade80" : "#f87171" }}>
            {inRange ? "✓ 40–50%" : `${arrive}%`}
          </div>
        </div>
        <div>
          <div style={{ color: "#4b5563", fontSize: 9, letterSpacing: 1, marginBottom: 3 }}>TARGET</div>
          <BatteryBar pct={chargeTo} isTarget />
        </div>
      </div>
    </div>
  );
}

function StopCard({ stop, isLast }) {
  const [open, setOpen] = useState(false);
  const isStart = stop.type === "start";
  const isEnd = stop.type === "end";
  const isCharge = stop.type === "charge";
  const isQuick = isCharge && stop.chargeTo && (stop.chargeTo - stop.arrive) < 20;
  const isLow = stop.totalUnits !== null && stop.totalUnits <= 2;
  const crowdMap = { sepi: ["green", "🟢 Sepi"], sedang: ["yellow", "🟡 Sedang"], ramai: ["red", "🔴 Ramai"] };
  const dotColor = isStart ? "#22c55e" : isEnd ? "#3b82f6" : "#f59e0b";
  const cardBorder = isStart ? "#14532d" : isEnd ? "#1e3a5f" : isQuick ? "#b45309" : "#78350f";

  return (
    <div style={{ display: "flex", gap: 14 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 26, flexShrink: 0 }}>
        <div style={{ width: isStart || isEnd ? 22 : 18, height: isStart || isEnd ? 22 : 18, borderRadius: "50%", background: dotColor, border: "3px solid #030712", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, flexShrink: 0, boxShadow: `0 0 8px ${dotColor}55` }}>
          {isStart ? "▶" : isEnd ? "⚑" : "⚡"}
        </div>
        {!isLast && <div style={{ width: 2, flex: 1, background: "#1f2937", minHeight: 20, marginTop: 4 }} />}
      </div>
      <div style={{ flex: 1, marginBottom: isLast ? 0 : 12, background: "#0d1117", border: `1px solid ${cardBorder}`, borderRadius: 10, overflow: "hidden", cursor: isCharge ? "pointer" : "default" }} onClick={() => isCharge && setOpen(v => !v)}>
        <div style={{ padding: "12px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6 }}>
            <div>
              <div style={{ fontWeight: 700, color: "#f9fafb", fontSize: 14, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                {stop.label}
                {isQuick && <Badge color="orange">Quick Stop</Badge>}
                {isLow && <Badge color="red">⚠ Unit Terbatas</Badge>}
              </div>
              <div style={{ color: "#6b7280", fontSize: 11, marginTop: 2 }}>{stop.sublabel}</div>
            </div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              {stop.km > 0 && !isEnd && <Badge color="blue">KM {stop.km}</Badge>}
              {stop.legKm > 0 && <Badge color="gray">+{stop.legKm} km</Badge>}
              {stop.crowd && <Badge color={crowdMap[stop.crowd][0]}>{crowdMap[stop.crowd][1]}</Badge>}
            </div>
          </div>
          {isCharge && <ChargeDiagram arrive={stop.arrive} chargeTo={stop.chargeTo} />}
          {isEnd && stop.arrive > 0 && (
            <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#4b5563", fontSize: 11 }}>Tiba dengan:</span>
              <BatteryBar pct={stop.arrive} />
            </div>
          )}
          {isCharge && stop.chargerSlots && <ChargerSlots slots={stop.chargerSlots} totalUnits={stop.totalUnits} />}
          {isCharge && (
            <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span style={{ color: "#a3e635", fontSize: 12, fontWeight: 600 }}>⚡ {stop.charger}</span>
              <span style={{ color: "#4b5563" }}>·</span>
              <span style={{ color: "#fbbf24", fontSize: 12, fontWeight: 600 }}>⏱ {stop.chargeMin}</span>
              <span style={{ color: "#4b5563" }}>·</span>
              <span style={{ color: "#6b7280", fontSize: 11, textDecoration: "underline" }}>{open ? "▲ tutup" : "▼ tips"}</span>
            </div>
          )}
        </div>
        {open && (
          <div style={{ padding: "10px 14px", borderTop: "1px solid #1a2234", background: "#070d1a" }}>
            <div style={{ color: "#fbbf24", fontSize: 11, fontWeight: 700, marginBottom: 4 }}>💡 TIPS & STRATEGI</div>
            <div style={{ color: "#cbd5e1", fontSize: 12, lineHeight: 1.7 }}>{stop.tips}</div>
          </div>
        )}
      </div>
    </div>
  );
}

function RouteStats({ stops }) {
  const ch = stops.filter(s => s.type === "charge");
  const totalMin = ch.reduce((a, s) => a + (s.chargeMin ? parseInt(s.chargeMin.replace(/\D.*/, ""), 10) : 0), 0);
  const allOk = ch.every(s => s.arrive >= 40 && s.arrive <= 50);
  const minU = Math.min(...ch.map(s => s.totalUnits ?? 99));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 6, marginBottom: 12 }}>
      {[
        { label: "Charging stops", val: ch.length },
        { label: "Total charge", val: `~${totalMin} mnt` },
        { label: "Semua 40–50%", val: allOk ? "✅ Ya" : "⚠️ Cek", warn: !allOk },
        { label: "Min unit", val: minU + "u", warn: minU <= 2 },
      ].map(s => (
        <div key={s.label} style={{ background: s.warn ? "#1a0505" : "#0d1117", border: `1px solid ${s.warn ? "#7f1d1d" : "#1f2937"}`, borderRadius: 8, padding: "8px 10px", textAlign: "center" }}>
          <div style={{ color: s.warn ? "#f87171" : "#f9fafb", fontWeight: 800, fontSize: 15 }}>{s.val}</div>
          <div style={{ color: "#6b7280", fontSize: 9, marginTop: 2 }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function BatteryProfile({ stops }) {
  return (
    <div style={{ marginTop: 20, background: "#0d1117", border: "1px solid #1f2937", borderRadius: 10, padding: "14px" }}>
      <div style={{ color: "#9ca3af", fontSize: 11, fontWeight: 700, marginBottom: 10 }}>📊 PROFIL BATERAI — ARRIVAL</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {stops.filter(s => s.type !== "start").map(s => (
          <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 78, color: "#6b7280", fontSize: 10, flexShrink: 0 }}>{s.type === "end" ? "Tiba" : `KM ${s.km}`}</div>
            <div style={{ flex: 1, height: 16, background: "#111827", borderRadius: 3, position: "relative", overflow: "hidden" }}>
              <div style={{ width: `${s.arrive}%`, height: "100%", background: s.type === "charge" ? (s.arrive >= 40 && s.arrive <= 50 ? "#f59e0b" : "#ef4444") : s.arrive >= 80 ? "#22c55e" : "#3b82f6", borderRadius: 3 }} />
              <div style={{ position: "absolute", left: "40%", top: 0, bottom: 0, width: 1, background: "#374151" }} />
              <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "#374151" }} />
            </div>
            <div style={{ width: 40, color: batteryColor(s.arrive), fontWeight: 700, fontSize: 11, flexShrink: 0 }}>
              {s.arrive}%{s.type === "charge" && <span style={{ marginLeft: 3, fontSize: 9 }}>{s.arrive >= 40 && s.arrive <= 50 ? "✓" : "⚠"}</span>}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 8, fontSize: 9, color: "#374151" }}>
        | = batas 40% & 50% · <span style={{ color: "#f59e0b" }}>■</span> dalam range · <span style={{ color: "#22c55e" }}>■</span> akhir
      </div>
    </div>
  );
}

// ─── FULL SPKLU LIST ──────────────────────────────────────────────────────────
function SpkluListItem({ item, isRecommended }) {
  const unitColor = item.units === null ? "#4b5563" : item.units <= 2 ? "#f87171" : item.units >= 7 ? "#4ade80" : "#fbbf24";
  const laneColor = item.lane === "A" ? "#22c55e" : item.lane === "B" ? "#f59e0b" : "#60a5fa";
  const laneLabel = item.lane === "A" ? "→ Sby" : "← Jkt";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "6px 10px", background: isRecommended ? "#0c1a14" : "#0d1117", border: `1px solid ${isRecommended ? "#14532d" : "#1a2234"}`, borderRadius: 6, marginBottom: 4 }}>

      {/* Lane direction pill */}
      <div style={{ background: laneColor + "1a", border: `1px solid ${laneColor}44`, borderRadius: 4, padding: "2px 6px", fontSize: 10, fontWeight: 800, color: laneColor, flexShrink: 0, minWidth: 44, textAlign: "center" }}>
        {laneLabel}
      </div>

      {/* KM badge */}
      <div style={{ background: "#0c1a2e", border: "1px solid #1e3a5f", borderRadius: 4, padding: "2px 7px", fontSize: 11, fontWeight: 800, color: "#60a5fa", flexShrink: 0, minWidth: 46, textAlign: "center" }}>
        {item.km}
      </div>

      {/* Charger type dots */}
      <div style={{ display: "flex", gap: 3, flexShrink: 0 }}>
        {item.ultra && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#c084fc", boxShadow: "0 0 4px #c084fc88" }} />}
        {item.fast && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#f59e0b", boxShadow: "0 0 4px #f59e0b88" }} />}
        {!item.fast && !item.ultra && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#60a5fa" }} />}
      </div>

      {/* Charger spec */}
      <div style={{ flex: 1, color: "#9ca3af", fontSize: 11, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {item.label}
      </div>

      {/* Badges right */}
      <div style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 4 }}>
        {isRecommended && (
          <span style={{ background: "#052e16", border: "1px solid #166534", borderRadius: 4, padding: "1px 5px", fontSize: 9, color: "#4ade80", fontWeight: 700 }}>★</span>
        )}
        <div style={{ background: "#111827", border: `1px solid ${unitColor}44`, borderRadius: 4, padding: "2px 7px", fontSize: 11, fontWeight: 800, color: unitColor, minWidth: 28, textAlign: "center" }}>
          {item.units !== null ? item.units + "u" : "—"}
        </div>
      </div>
    </div>
  );
}

function FullSpkluList() {
  const [dirFilter, setDirFilter] = useState("all");   // all | A | B
  const [typeFilter, setTypeFilter] = useState("all");   // all | ultra | rekom | limited
  const [search, setSearch] = useState("");

  const allItems = ALL_SPKLU.flatMap(s => s.items);
  const totalUnitsKnown = allItems.reduce((a, i) => a + (i.units || 0), 0);

  const matchesDir = (item) => {
    if (dirFilter === "A") return item.lane === "A" || item.lane === "AB";
    if (dirFilter === "B") return item.lane === "B" || item.lane === "AB";
    return true;
  };
  const matchesType = (item) => {
    if (typeFilter === "ultra") return item.ultra;
    if (typeFilter === "rekom") return RECOMMENDED_KM.includes(item.km);
    if (typeFilter === "limited") return item.units !== null && item.units <= 2;
    return true;
  };
  const matchesSearch = (item, sectionName) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return item.km.toLowerCase().includes(q) || item.label.toLowerCase().includes(q) || sectionName.toLowerCase().includes(q);
  };

  const visibleCount = ALL_SPKLU.reduce((acc, s) => acc + s.items.filter(i => matchesDir(i) && matchesType(i) && matchesSearch(i, s.section)).length, 0);

  return (
    <div>
      {/* Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 14 }}>
        {[
          { label: "Total rest area", val: allItems.length },
          { label: "Total unit (diketahui)", val: totalUnitsKnown + "+" },
          { label: "Dengan Ultra-Fast", val: allItems.filter(i => i.ultra).length },
        ].map(s => (
          <div key={s.label} style={{ background: "#0d1117", border: "1px solid #1f2937", borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
            <div style={{ color: "#f9fafb", fontWeight: 800, fontSize: 18 }}>{s.val}</div>
            <div style={{ color: "#6b7280", fontSize: 10, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <input
        placeholder="Cari KM atau nama ruas..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: "100%", boxSizing: "border-box", background: "#0d1117", border: "1px solid #374151", borderRadius: 8, padding: "8px 12px", color: "#f9fafb", fontSize: 12, marginBottom: 10, outline: "none" }}
      />

      {/* Direction filter — big prominent toggle */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ color: "#6b7280", fontSize: 10, letterSpacing: 1, fontWeight: 700, marginBottom: 6 }}>ARAH PERJALANAN</div>
        <div style={{ display: "flex", gap: 6 }}>
          {[
            { id: "all", label: "🔀 Semua jalur", sub: "A + B" },
            { id: "A", label: "→ Jakarta ke Surabaya", sub: "Jalur A (mudik)" },
            { id: "B", label: "← Surabaya ke Jakarta", sub: "Jalur B (balik)" },
          ].map(d => (
            <button key={d.id} onClick={() => setDirFilter(d.id)} style={{
              flex: 1, padding: "8px 6px", borderRadius: 8, cursor: "pointer",
              border: `2px solid ${dirFilter === d.id ? (d.id === "A" ? "#22c55e" : d.id === "B" ? "#f59e0b" : "#60a5fa") : "#1f2937"}`,
              background: dirFilter === d.id ? (d.id === "A" ? "#052e16" : d.id === "B" ? "#422006" : "#0c1a2e") : "#0d1117",
              color: dirFilter === d.id ? (d.id === "A" ? "#4ade80" : d.id === "B" ? "#fbbf24" : "#60a5fa") : "#6b7280",
              fontWeight: 700, fontSize: 11,
            }}>
              {d.label}
              <div style={{ fontSize: 9, opacity: 0.7, fontWeight: 400, marginTop: 2 }}>{d.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Type filter pills */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {[
          { id: "all", label: "Semua" },
          { id: "ultra", label: "⚡ Ultra-Fast" },
          { id: "rekom", label: "★ Rekomendasi" },
          { id: "limited", label: "⚠ Unit Terbatas" },
        ].map(f => (
          <button key={f.id} onClick={() => setTypeFilter(f.id)} style={{
            padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700, cursor: "pointer",
            border: `1px solid ${typeFilter === f.id ? "#22c55e" : "#374151"}`,
            background: typeFilter === f.id ? "#052e16" : "#0d1117",
            color: typeFilter === f.id ? "#4ade80" : "#6b7280",
          }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Results count + legend */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 6 }}>
        <div style={{ fontSize: 11, color: "#6b7280" }}>
          Menampilkan <span style={{ color: "#f9fafb", fontWeight: 700 }}>{visibleCount}</span> rest area
        </div>
        <div style={{ display: "flex", gap: 10, fontSize: 9, color: "#6b7280", flexWrap: "wrap" }}>
          <span><span style={{ color: "#c084fc" }}>●</span> Ultra-fast</span>
          <span><span style={{ color: "#f59e0b" }}>●</span> Fast DC</span>
          <span><span style={{ color: "#60a5fa" }}>●</span> AC/Slow</span>
          <span style={{ color: "#f87171" }}>■≤2u</span>
          <span style={{ color: "#fbbf24" }}>■3–6u</span>
          <span style={{ color: "#4ade80" }}>■7+u</span>
        </div>
      </div>

      {/* Direction legend bar */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12, fontSize: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div style={{ width: 28, height: 14, background: "#22c55e1a", border: "1px solid #22c55e44", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#22c55e", fontWeight: 800 }}>→ Sby</div>
          <span style={{ color: "#6b7280" }}>= Jalur A (mudik, arah Surabaya)</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div style={{ width: 28, height: 14, background: "#f59e0b1a", border: "1px solid #f59e0b44", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#f59e0b", fontWeight: 800 }}>← Jkt</div>
          <span style={{ color: "#6b7280" }}>= Jalur B (balik, arah Jakarta)</span>
        </div>
      </div>

      {/* Section list */}
      {ALL_SPKLU.map(section => {
        const visible = section.items.filter(i => matchesDir(i) && matchesType(i) && matchesSearch(i, section.section));
        if (visible.length === 0) return null;
        const sectionUnits = section.items.reduce((a, i) => a + (i.units || 0), 0);
        return (
          <div key={section.section} style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 3, height: 16, background: section.color || "#374151", borderRadius: 2 }} />
              <div style={{ color: "#e5e7eb", fontSize: 12, fontWeight: 700 }}>{section.section}</div>
              <div style={{ color: "#4b5563", fontSize: 10 }}>{section.sectionKm}</div>
              <div style={{ marginLeft: "auto", color: "#6b7280", fontSize: 10 }}>{visible.length}/{section.items.length} · {sectionUnits > 0 ? sectionUnits + "u" : ""}</div>
            </div>
            {visible.map(item => (
              <SpkluListItem key={item.km} item={item} isRecommended={RECOMMENDED_KM.includes(item.km)} />
            ))}
          </div>
        );
      })}

      <div style={{ marginTop: 8, padding: "10px 14px", background: "#0d1117", borderRadius: 8, border: "1px solid #1f2937", fontSize: 10, color: "#4b5563", lineHeight: 1.8 }}>
        <strong style={{ color: "#6b7280" }}>Sumber:</strong> Detik Oto / JatimTimes (11 Mar 2026), Tempo.co Data, Kompas Otomotif, PlugShare. "—" = data unit tidak tersedia.
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function MudikPlan() {
  const [tab, setTab] = useState("go");
  const stops = tab === "go" ? goStops : backStops;

  const alerts = [
    { icon: "⚠️", title: "Contraflow aktif saat berangkat", body: "Sabtu 21 Mar: pkl 12:00–20:00 WIB\nMinggu 22 Mar: pkl 09:00–18:00 WIB\nLokasi: KM 47–70 (Tol Jakarta–Cikampek)\n→ Berangkat SEBELUM jam ini", border: "#78350f", bg: "#0d0602" },
    { icon: "🔄", title: "One-way arus balik (23–29 Mar)", body: "Berlaku pkl 12:00 dari KM 421 (Solo) → Jakarta.\nGanjil-genap arus balik: KM 414 → KM 47.", border: "#1e3a5f", bg: "#02060f" },
    { icon: "📱", title: "Anti-antrean SPKLU", body: "Pantau PLN Mobile (Road Trip Planner). Jika penuh, boleh exit tol dan charge di arteri — tidak kena biaya tambahan.", border: "#14532d", bg: "#020d05" },
  ];

  const TABS = [
    { id: "go", label: "🛣️ Berangkat", sub: "4 stops" },
    { id: "back", label: "🔙 Balik", sub: "3 stops" },
    { id: "list", label: "📋 Semua SPKLU", sub: "Trans-Jawa" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#030712", color: "#f9fafb", fontFamily: "system-ui,-apple-system,sans-serif", paddingBottom: 48 }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(160deg,#022c22 0%,#0a0f1e 70%)", borderBottom: "1px solid #0d2d1f", padding: "22px 20px 18px" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <div style={{ color: "#4ade80", fontSize: 10, fontWeight: 800, letterSpacing: 2, marginBottom: 4 }}>PLAN MUDIK LEBARAN 2026</div>
          <h1 style={{ margin: 0, fontSize: 21, fontWeight: 800 }}>Jakarta ↔ Jombang</h1>
          <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: 12 }}>BYD M6 Superior · Tol Trans-Jawa · 21/22 Mar 2026</p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 10, background: "#422006", border: "1px solid #78350f", borderRadius: 20, padding: "4px 12px", fontSize: 11, color: "#fbbf24", fontWeight: 700 }}>
            ⚡ Rule: setiap charging stop → baterai masuk 40–50%
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "0 16px" }}>

        {/* Spec row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14 }}>
          {[
            { icon: "🔋", label: "Battery", val: "71.8 kWh Blade" },
            { icon: "⚡", label: "Max DC", val: "115 kW" },
            { icon: "🛣️", label: "Real-world range", val: "~360 km" },
            { icon: "📏", label: "Total jarak", val: "~670 km" },
          ].map(c => (
            <div key={c.label} style={{ background: "#0d1117", border: "1px solid #1f2937", borderRadius: 8, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>{c.icon}</span>
              <div>
                <div style={{ color: "#6b7280", fontSize: 9, letterSpacing: 1 }}>{c.label}</div>
                <div style={{ color: "#f9fafb", fontSize: 13, fontWeight: 700 }}>{c.val}</div>
              </div>
            </div>
          ))}
        </div>

        {tab !== "list" && (
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            {alerts.map(a => (
              <div key={a.title} style={{ background: a.bg, border: `1px solid ${a.border}`, borderRadius: 8, padding: "10px 14px" }}>
                <div style={{ fontWeight: 700, fontSize: 12, color: "#f9fafb", marginBottom: 3 }}>{a.icon} {a.title}</div>
                <div style={{ color: "#9ca3af", fontSize: 11, lineHeight: 1.7, whiteSpace: "pre-line" }}>{a.body}</div>
              </div>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: "flex", gap: 6, marginTop: 18, marginBottom: 14 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: "9px 6px", borderRadius: 8,
              border: `2px solid ${tab === t.id ? "#22c55e" : "#1f2937"}`,
              background: tab === t.id ? "#052e16" : "#0d1117",
              color: tab === t.id ? "#4ade80" : "#6b7280",
              fontWeight: 700, fontSize: 12, cursor: "pointer",
            }}>
              {t.label}
              <div style={{ fontSize: 9, opacity: 0.7, fontWeight: 400, marginTop: 2 }}>{t.sub}</div>
            </button>
          ))}
        </div>

        {tab !== "list" && (
          <>
            <RouteStats stops={stops} />
            {tab === "go" ? (
              <div style={{ marginBottom: 14, padding: "10px 14px", background: "#0c1a2e", border: "1px solid #1e3a5f", borderRadius: 8, fontSize: 11, color: "#93c5fd", lineHeight: 1.8 }}>
                <strong>Note berangkat:</strong> KM 575A adalah <em>quick positioning stop</em> (~7–10 mnt, ke 60% saja) agar tiba KM 626A di 46%. Charge ke 100% di KM 626A → tiba Tembelang <strong>~91%</strong>.
              </div>
            ) : (
              <div style={{ marginBottom: 14, padding: "10px 14px", background: "#0c1a2e", border: "1px solid #1e3a5f", borderRadius: 8, fontSize: 11, color: "#93c5fd", lineHeight: 1.8 }}>
                <strong>Note balik:</strong> KM 487B hanya 1 unit — antisipasi antrean! Charge hanya ke <strong>75%</strong> agar tiba KM 389B di 48%.
              </div>
            )}
            {stops.map((stop, i) => <StopCard key={stop.id} stop={stop} isLast={i === stops.length - 1} />)}
            <BatteryProfile stops={stops} />
            <div style={{ marginTop: 12, padding: "10px 14px", background: "#0d1117", borderRadius: 8, border: "1px solid #1f2937", fontSize: 10, color: "#4b5563", lineHeight: 1.8 }}>
              <strong style={{ color: "#6b7280" }}>Catatan:</strong> Range real-world ~360 km dari 100% (highway 100–110 km/h, AC on). Aktual ±15%. Tap setiap stop untuk tips.
            </div>
          </>
        )}

        {tab === "list" && <FullSpkluList />}
      </div>
    </div>
  );
}
