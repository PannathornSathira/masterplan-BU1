import { useState } from 'react';
import { CEO_DASHBOARD_DATA } from '../../data/ceoDashboardData';

const TOTAL_BUDGET = 500000;
const fmtTHB = (n) => `${new Intl.NumberFormat('th-TH').format(Math.round(n))} ฿`;

const ICU_ROUNDS = [
  { num: 'รอบ 1', emoji: '🔬', title: 'Bench test', desc: 'ทำซ้ำการเปลี่ยนน้ำหนักและสายหลุด ตรวจไทม์ไลน์ 1 เตียง + Gap' },
  { num: 'รอบ 2', emoji: '🐾', title: 'Representative bed', desc: 'ทดสอบในกรงและผ้าปูจริง เทียบอ้างอิงตามเกณฑ์ความแม่นยำ' },
  { num: 'รอบ 3', emoji: '👩‍⚕️', title: 'Staff trial', desc: 'เจ้าหน้าที่ใช้ไทม์ไลน์คู่การดูแลปกติ เช็กการตีความข้อมูลหาย' },
  { num: 'รอบ 4', emoji: '🏥', title: 'Operational handover', desc: 'ส่งเวรจริง 1 เตียง ทบทวนประโยชน์และข้อจำกัดก่อนลงทุนต่อ' }
];

export function BudgetAndSimulator() {
  const [activeBudgetId, setActiveBudgetId] = useState('icu');
  const [simLimit, setSimLimit] = useState(50000);
  const [simPaid, setSimPaid] = useState(0);
  const [simOrder, setSimOrder] = useState(100000);
  const [simCloseout, setSimCloseout] = useState(0);
  const [simRecovery, setSimRecovery] = useState(0);
  const [simPartnerPaid, setSimPartnerPaid] = useState(true);

  const budgetItems = CEO_DASHBOARD_DATA.budgetItems;
  const activeItem = budgetItems.find((i) => i.id === activeBudgetId) || budgetItems[0];
  const activePct = Math.round((activeItem.amount / TOTAL_BUDGET) * 100);

  // Donut calculations
  const r = 76;
  const cx = 110;
  const cy = 110;
  const circ = 2 * Math.PI * r;
  let runningOffset = 0;

  const slices = budgetItems.map((item) => {
    const frac = item.amount / TOTAL_BUDGET;
    const dash = frac * circ;
    const offset = runningOffset;
    runningOffset += dash;
    return { item, dash, offset };
  });

  // Revised Project Stop-Loss Simulator (per Development budget proposal.md)
  const stopLossCap = Math.max(1000, Number(simLimit) || 50000);
  const paid = Math.max(0, Number(simPaid) || 0);
  const roundTotal = Math.max(0, Number(simOrder) || 0);
  const closeout = Math.max(0, Number(simCloseout) || 0);
  const recovery = Math.max(0, Number(simRecovery) || 0);

  const fondtechRoundShare = simPartnerPaid ? roundTotal * 0.5 : roundTotal;
  const netExposure = Math.max(0, paid + fondtechRoundShare + closeout - recovery);
  const remaining = stopLossCap - netExposure;
  const ratio = Math.min(100, (netExposure / stopLossCap) * 100);

  let gaugeColor = '#2dd4bf';
  let verdictClass = 'verdict-box verdict-ok';
  let verdictContent = (
    <>
      <strong>✅ Continue (ผ่านเพดานรอบนี้):</strong> ส่วนแบ่ง FondTech รอบนี้{' '}
      <strong>{fmtTHB(fondtechRoundShare)}</strong> รวมความเสี่ยงสะสม{' '}
      <strong>{fmtTHB(netExposure)}</strong> เหลือพื้นที่ใต้เพดานอีก{' '}
      <strong>{fmtTHB(remaining)}</strong>
    </>
  );

  if (!simPartnerPaid) {
    gaugeColor = '#ef4444';
    verdictClass = 'verdict-box verdict-stop';
    verdictContent = (
      <>
        <strong>⛔ พักคำสั่งซื้อ:</strong> ยังไม่ได้รับเงินร่วมทุน 50% จากพันธมิตร (หากแบกเต็มจำนวน ความเสี่ยงสะสมจะพุ่งเป็น{' '}
        <strong>{fmtTHB(netExposure)}</strong>)
      </>
    );
  } else if (netExposure > stopLossCap) {
    gaugeColor = '#ef4444';
    verdictClass = 'verdict-box verdict-stop';
    verdictContent = (
      <>
        <strong>⛔ เกินเพดาน Project Stop-Loss:</strong> ความเสี่ยงสะสมต่อฝ่าย{' '}
        <strong>{fmtTHB(netExposure)}</strong> เกินเพดานที่ตั้งไว้ ({fmtTHB(stopLossCap)}) อยู่{' '}
        <strong>{fmtTHB(netExposure - stopLossCap)}</strong> → ต้องอนุมัติเพดานใหม่, หาวิธีเทสต์ที่ถูกลงแต่ยังตอบคำถามได้ หรือชะลอ/หยุด
      </>
    );
  } else if (ratio >= 85) {
    gaugeColor = '#eab308';
  }

  return (
    <section className="band band-gray" id="budget">
      <div className="band-inner">
        <div className="section-head-center">
          <span className="section-tag">💰 Budget &amp; Round-Based Stop-Loss</span>
          <h2 className="section-title">งบประมาณ 500,000 บาท &amp; เครื่องจำลอง Project Stop-Loss รายรอบ</h2>
          <p className="section-subtitle">
            แยกเงินดำเนินงานบริษัท (~110k ≈ 4.7 เดือน) ออกจากเงินเฉพาะโครงการ 250k และตัดสินใจ Continue / Repeat / Stop ทีละรอบทดสอบ
          </p>
        </div>

        <div className="budget-grid" style={{ marginBottom: '1.5rem' }}>
          {/* Left: Donut & List */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)', marginBottom: '0.2rem' }}>
              🍩 สัดส่วนงบประมาณรวม 500,000 บาท
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              งานตามแผน 450,000 ฿ + สำรองกลาง 50,000 ฿ (คลิกรายการดูเงื่อนไข)
            </p>

            <div className="donut-layout">
              <svg
                viewBox="0 0 220 220"
                id="budget-donut"
                style={{ width: '100%', maxWidth: '210px', margin: '0 auto', display: 'block' }}
                role="img"
                aria-label="แผนภูมิวงกลมงบประมาณ"
              >
                {slices.map(({ item, dash, offset }) => {
                  const isActive = item.id === activeBudgetId;
                  return (
                    <circle
                      key={item.id}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="none"
                      stroke={item.color}
                      strokeWidth={isActive ? 32 : 26}
                      strokeDasharray={`${dash - 2} ${circ}`}
                      strokeDashoffset={-offset}
                      transform={`rotate(-90 ${cx} ${cy})`}
                      style={{ cursor: 'pointer', transition: 'stroke-width 200ms ease' }}
                      onClick={() => setActiveBudgetId(item.id)}
                    />
                  );
                })}
                <text x={cx} y={cy - 10} textAnchor="middle" fontSize="18">
                  {activeItem.emoji}
                </text>
                <text x={cx} y={cy + 12} textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700">
                  500,000 ฿
                </text>
                <text x={cx} y={cy + 30} textAnchor="middle" fill="#0d9488" fontSize="11" fontWeight="700">
                  เลือกอยู่ {activePct}%
                </text>
              </svg>

              <div className="budget-list" id="budget-list">
                {budgetItems.map((item) => {
                  const p = Math.round((item.amount / TOTAL_BUDGET) * 100);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`budget-row ${item.id === activeBudgetId ? 'active' : ''}`}
                      onClick={() => setActiveBudgetId(item.id)}
                    >
                      <span className="budget-swatch" style={{ background: item.color }} />
                      <span className="budget-name">{item.emoji} {item.name}</span>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{p}%</span>
                      <span className="budget-amt">{fmtTHB(item.amount)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="budget-detail-box" id="budget-detail-box">
              <div style={{ fontWeight: 700, color: 'var(--dark-blue)', marginBottom: '0.25rem' }}>
                {activeItem.emoji} {activeItem.name} — {fmtTHB(activeItem.amount)} ({activePct}%)
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>{activeItem.desc}</div>
            </div>
          </div>

          {/* Right: Dark-Blue Revised Project Stop-Loss Simulator */}
          <div className="sim-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
              <h3 style={{ fontSize: '1.12rem', color: '#ffffff' }}>🛡️ เครื่องจำลอง Project Stop-Loss (รายรอบ)</h3>
              <span className="badge badge-teal">รออนุมัติจากราคาเทสต์แรก</span>
            </div>

            {/* Operating Cash Runway Strip */}
            <div style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>
              💼 เงินสดดำเนินงาน FondTech (~110,000 ฿ ÷ ค่าใช้จ่ายคงที่ ~23,500 ฿/เดือน) — แยกจากเงินโครงการ 250k:
            </div>
            <div className="cash-split-bar" title="เงินดำเนินงาน 110,000 บาท ครอบคลุมค่าใช้จ่ายคงที่ประมาณ 4.7 เดือน">
              <div className="cash-safe" style={{ width: '82%' }}>🔒 Runway เงินดำเนินงาน ~4.7 เดือน (110,000 ฿ · แยกกระเป๋า)</div>
              <div className="cash-risk" style={{ width: '18%' }}>250k ระดมแยก</div>
            </div>

            <div className="sim-presets">
              <button
                type="button"
                className="sim-preset-btn"
                id="preset-build1"
                onClick={() => {
                  setSimLimit(50000);
                  setSimPaid(0);
                  setSimOrder(100000);
                  setSimCloseout(0);
                  setSimRecovery(0);
                  setSimPartnerPaid(true);
                }}
              >
                ✅ ตัวอย่างเทสต์แรก 100k (ฝ่ายละ 50k)
              </button>
              <button
                type="button"
                className="sim-preset-btn"
                id="preset-build2"
                onClick={() => {
                  setSimLimit(50000);
                  setSimPaid(0);
                  setSimOrder(150000);
                  setSimCloseout(0);
                  setSimRecovery(0);
                  setSimPartnerPaid(true);
                }}
              >
                ⛔ เทสต์แรก 150k (ฝ่ายละ 75k)
              </button>
              <button
                type="button"
                className="sim-preset-btn"
                id="preset-grant"
                onClick={() => {
                  setSimLimit(100000);
                  setSimPaid(50000);
                  setSimOrder(80000);
                  setSimCloseout(10000);
                  setSimRecovery(0);
                  setSimPartnerPaid(true);
                }}
              >
                🔄 รอบ 2 สะสม (+80k)
              </button>
            </div>

            <div className="sim-controls">
              <div className="sim-field">
                <label htmlFor="sim-limit">🎯 เพดาน Project Stop-Loss ต่อฝ่าย (฿)</label>
                <input
                  type="number"
                  id="sim-limit"
                  value={simLimit}
                  min="5000"
                  step="5000"
                  onChange={(e) => setSimLimit(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="sim-paid">💸 ส่วน FondTech จ่ายสะสมรอบก่อน (฿)</label>
                <input
                  type="number"
                  id="sim-paid"
                  value={simPaid}
                  min="0"
                  step="5000"
                  onChange={(e) => setSimPaid(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="sim-order">🧾 งบเทสต์รอบนี้รวม 2 ฝ่าย (฿)</label>
                <input
                  type="number"
                  id="sim-order"
                  value={simOrder}
                  min="0"
                  step="5000"
                  onChange={(e) => setSimOrder(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="sim-closeout">📌 ภาระผูกพัน/ค่าปิดงานส่วน FondTech (฿)</label>
                <input
                  type="number"
                  id="sim-closeout"
                  value={simCloseout}
                  min="0"
                  step="1000"
                  onChange={(e) => setSimCloseout(e.target.value)}
                />
              </div>
            </div>

            <div className="sim-controls" style={{ gridTemplateColumns: '1fr' }}>
              <div className="sim-field">
                <label htmlFor="sim-grant">♻️ เงินคืน/ยอดเรียกคืนที่ยืนยันได้เมื่อปิดโครงการ (฿)</label>
                <input
                  type="number"
                  id="sim-grant"
                  value={simRecovery}
                  min="0"
                  step="5000"
                  onChange={(e) => setSimRecovery(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.8rem', fontSize: '0.8rem', color: '#e2e8f0' }}>
              <input
                type="checkbox"
                id="sim-partner-paid"
                checked={simPartnerPaid}
                onChange={(e) => setSimPartnerPaid(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: '#2dd4bf' }}
              />
              <label htmlFor="sim-partner-paid" style={{ cursor: 'pointer' }}>
                🤝 แบ่งสัดส่วน 50:50 กับ PetThonglor ตามข้อตกลงแล้ว
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700 }}>
              <span>ความเสี่ยงขาดทุนสะสมต่อฝ่าย (Carry Forward)</span>
              <span id="sim-exposure-text">
                {fmtTHB(netExposure)} / {fmtTHB(stopLossCap)}
              </span>
            </div>
            <div className="gauge-bar-bg">
              <div
                className="gauge-bar-fill"
                id="sim-gauge-fill"
                style={{ width: `${ratio}%`, background: gaugeColor }}
              />
            </div>
            <div className={verdictClass} id="sim-verdict">
              {verdictContent}
            </div>
            <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.65rem' }}>
              *เงินที่ระดมจากนักลงทุนสำหรับส่วน FondTech ก็นับเป็น Capital at Risk เมื่อจ่ายออกไปแล้ว · กรอบ 20k เดิมเป็นของเงินดำเนินงานเก่า ตัวเลข 50k/75k เป็นตัวอย่างรอราคาเทสต์จริงและการอนุมัติ
            </div>
          </div>
        </div>

        {/* 4 PetGuard ICU Decision Rounds Card */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.85rem' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)' }}>
                🚦 เกณฑ์ตัดสินใจรายรอบ (Continue · Repeat · Stop) — PetGuard ICU 4 รอบทดสอบ
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                ให้ทุนไปจนถึงการทดสอบถัดไปที่ตอบคำถามได้ · Pressing Sense ใช้หลักฐานแผนที่แรงกดคู่และประมาณการ Pilot แยกต่างหาก
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-ok">✅ Continue: ผ่านเกณฑ์+อนุมัติรอบถัดไป</span>
              <span className="badge badge-warn">🔄 Repeat: แก้เฉพาะจุดใต้เพดาน</span>
              <span className="badge badge-danger">⛔ Stop: ไม่คุ้มลงทุนต่อ</span>
            </div>
          </div>
          <div className="clinical-steps-grid">
            {ICU_ROUNDS.map((rd) => (
              <div className="clinical-step-card" key={rd.num} style={{ boxShadow: 'none', background: 'var(--surface-alt)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.35rem' }}>{rd.emoji}</span>
                  <span className="badge badge-dark">{rd.num}</span>
                </div>
                <h4 style={{ fontSize: '0.94rem', color: 'var(--dark-blue)' }}>{rd.title}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{rd.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
