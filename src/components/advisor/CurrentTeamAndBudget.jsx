import { useState } from 'react';
import { ADVISOR_BRIEF_DATA } from '../../data/advisorBriefData';
import { CEO_DASHBOARD_DATA } from '../../data/ceoDashboardData';

const TOTAL_BUDGET = 500000;
const fmtTHB = (n) => `${new Intl.NumberFormat('th-TH').format(Math.round(n))} ฿`;
const OKR_PERIOD_KEYS = ['M0', 'M1', 'M2–3', 'M4–6', 'M7–9', 'M10–12'];

export function CurrentTeamAndBudget({ onNavigateCeo }) {
  const [roleFilter, setRoleFilter] = useState('all');
  const [activeBudgetId, setActiveBudgetId] = useState('icu');
  const [pathView, setPathView] = useState('both');
  const [unhappyScenarioId, setUnhappyScenarioId] = useState('fail-r2');

  const { currentTeam, projectStopLoss, settlementExample } = ADVISOR_BRIEF_DATA;
  const activeUnhappyScenario =
    projectStopLoss.unhappyScenarios.find((sc) => sc.id === unhappyScenarioId) ||
    projectStopLoss.unhappyScenarios[0];
  const { ppingSpotlight, haveNow, needToFill, roleTimelineMatrix } = currentTeam;

  const visibleRoles =
    roleFilter === 'all'
      ? roleTimelineMatrix
      : roleTimelineMatrix.filter((r) => r.id === roleFilter);

  const budgetItems = CEO_DASHBOARD_DATA.budgetItems;
  const activeBudget = budgetItems.find((b) => b.id === activeBudgetId) || budgetItems[0];
  const activePct = Math.round((activeBudget.amount / TOTAL_BUDGET) * 100);

  // Donut calculations
  const r = 74;
  const cx = 105;
  const cy = 105;
  const circ = 2 * Math.PI * r;
  let runningOffset = 0;

  const donutSlices = budgetItems.map((item) => {
    const frac = item.amount / TOTAL_BUDGET;
    const dash = frac * circ;
    const offset = runningOffset;
    runningOffset += dash;
    return { item, dash, offset, pct: Math.round(frac * 100) };
  });

  return (
    <>
      {/* Chapter 4: Current Team, P'Ping Spotlight & OKR Contribution Matrix */}
      <section className="band band-gray" id="advisor-team">
        <div className="band-inner">
          <div className="section-head-center">
            <span className="section-tag">4. 👥 Current Team &amp; P’Ping’s Role</span>
            <h2 className="section-title">ทีมงานที่มีอยู่ตอนนี้, ตำแหน่งพี่ปิ๊ง &amp; ใครทำอะไรตามไทม์ไลน์ OKR</h2>
            <p className="section-subtitle">
              เห็นชัดทั้งคนที่พร้อมแล้ว ตำแหน่งที่เปิดรับ และกิจกรรมของแต่ละบทบาทตั้งแต่เดือนที่ 0 ถึงเดือนที่ 12
            </p>
          </div>

          {/* Highlighted P'Ping Spotlight */}
          <div className="pping-spotlight">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="step-circle" style={{ background: 'var(--dark-blue)' }}>🔧</div>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)' }}>
                    📍 ตำแหน่งของพี่ปิ๊งในโครงสร้างโครงการ
                  </div>
                  <h3 style={{ fontSize: '1.12rem', color: 'var(--dark-blue)' }}>
                    {ppingSpotlight.name} — {ppingSpotlight.role}
                  </h3>
                </div>
              </div>
              <span className="badge badge-warn">{ppingSpotlight.status}</span>
            </div>
            <ul>
              {ppingSpotlight.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>

          {/* Side-by-side: Have Now vs Need to Fill */}
          <div className="readiness-grid">
            <div className="readiness-col ready">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '1.08rem', color: 'var(--dark-blue)' }}>✅ คนที่มีชื่อและบทบาทแล้วตอนนี้</h3>
                <span className="badge badge-ok">{haveNow.length} คน</span>
              </div>
              <div className="readiness-list">
                {haveNow.map((p) => (
                  <div className="readiness-row" key={p.name}>
                    <span className="readiness-row-emoji">{p.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <span className="readiness-row-title">{p.name} ({p.org})</span>
                        <span className={`badge badge-${p.statusType}`}>{p.status}</span>
                      </div>
                      <div style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--primary-hover)' }}>{p.role}</div>
                      <div className="readiness-row-detail">{p.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="readiness-col pending">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '1.08rem', color: 'var(--dark-blue)' }}>⏳ ตำแหน่งที่ต้องสรรหา / รอระบุชื่อ</h3>
                <span className="badge badge-warn">{needToFill.length} ตำแหน่ง</span>
              </div>
              <div className="readiness-list">
                {needToFill.map((p) => (
                  <div className="readiness-row" key={p.name}>
                    <span className="readiness-row-emoji">{p.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <span className="readiness-row-title">{p.name} ({p.org})</span>
                        <span className={`badge badge-${p.statusType}`}>{p.status}</span>
                      </div>
                      <div style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--primary-hover)' }}>{p.role}</div>
                      <div className="readiness-row-detail">{p.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Role x OKR Timeline Contribution Matrix */}
          <div className="matrix-wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.85rem' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)' }}>
                  🗓️ ตารางกิจกรรมตามไทม์ไลน์ OKR: ใครทำอะไรในแต่ละช่วงเดือน?
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  แถบสีเขียวมินต์คือช่วงงานของพี่ปิ๊ง (P’Ping) — สามารถกดกรองดูเฉพาะบทบาทที่สนใจได้
                </p>
              </div>
              <div className="btn-group">
                <button
                  type="button"
                  className={`btn-tab ${roleFilter === 'all' ? 'active' : ''}`}
                  style={{ padding: '0.32rem 0.72rem', fontSize: '0.76rem' }}
                  onClick={() => setRoleFilter('all')}
                >
                  👥 ทุกบทบาท
                </button>
                {roleTimelineMatrix.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`btn-tab ${roleFilter === r.id ? 'active' : ''}`}
                    style={{ padding: '0.32rem 0.72rem', fontSize: '0.76rem' }}
                    onClick={() => setRoleFilter(r.id)}
                  >
                    {r.emoji} {r.role.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <table className="matrix-table">
              <thead>
                <tr>
                  <th>บทบาท / ผู้รับผิดชอบ</th>
                  {OKR_PERIOD_KEYS.map((period) => (
                    <th key={period}>{period}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRoles.map((row) => (
                  <tr key={row.id} className={row.highlight ? 'matrix-row-highlight' : ''}>
                    <td className="matrix-role-cell">
                      <div style={{ fontWeight: 700, color: 'var(--dark-blue)', fontSize: '0.82rem' }}>
                        {row.emoji} {row.role}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--primary-hover)', fontWeight: 600 }}>
                        {row.sub}
                      </div>
                    </td>
                    {OKR_PERIOD_KEYS.map((period) => (
                      <td key={period}>{row.activities[period]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Chapter 5: Visual Budget, Deal Flow & Cut-Loss Graphs */}
      <section className="band band-white" id="advisor-budget">
        <div className="band-inner">
          <div className="section-head-center">
            <span className="section-tag">5. 💰 Budget, The Deal &amp; Project Stop-Loss</span>
            <h2 className="section-title">งบกองกลาง 500,000 ฿, โครงสร้างดีล และกลไก Project Stop-Loss รายรอบ</h2>
            <p className="section-subtitle">
              ดูสัดส่วนงบเป็นกราฟ การไหลของเงินกองกลางที่บริหารได้คล่องตัว และขั้นตอนตัดสินใจทีละรอบทดสอบ (Continue · Repeat · Stop)
            </p>
          </div>

          {/* Row 1: Visual Budget Donut + Deal Flow Diagram */}
          <div className="visual-budget-grid">
            {/* Left: Interactive Budget Donut & Stacked Bar */}
            <div className="card">
              <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)', marginBottom: '0.2rem' }}>
                🍩 กราฟสัดส่วนงบกองกลาง 500,000 ฿ (คลิกดูแต่ละก้อน)
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                งานตามแผน 500,000 บาท
              </p>

              {/* Stacked Horizontal Bar */}
              <div className="stacked-bar-track" aria-label="แถบสัดส่วนงบประมาณ 500,000 บาท">
                {donutSlices.map(({ item, pct }) => (
                  <div
                    key={item.id}
                    className="stacked-bar-seg"
                    style={{ width: `${pct}%`, background: item.color }}
                    title={`${item.name}: ${fmtTHB(item.amount)} (${pct}%)`}
                    onClick={() => setActiveBudgetId(item.id)}
                  >
                    {pct >= 10 ? `${pct}%` : ''}
                  </div>
                ))}
              </div>

              <div className="donut-layout" style={{ marginTop: '0.9rem' }}>
                <svg
                  viewBox="0 0 210 210"
                  style={{ width: '100%', maxWidth: '195px', margin: '0 auto', display: 'block' }}
                  role="img"
                  aria-label="แผนภูมิวงกลมงบประมาณ 500,000 บาท"
                >
                  {donutSlices.map(({ item, dash, offset }) => {
                    const isActive = item.id === activeBudgetId;
                    return (
                      <circle
                        key={item.id}
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill="none"
                        stroke={item.color}
                        strokeWidth={isActive ? 30 : 24}
                        strokeDasharray={`${dash - 2} ${circ}`}
                        strokeDashoffset={-offset}
                        transform={`rotate(-90 ${cx} ${cy})`}
                        style={{ cursor: 'pointer', transition: 'stroke-width 200ms ease' }}
                        onClick={() => setActiveBudgetId(item.id)}
                      />
                    );
                  })}
                  <text x={cx} y={cy - 8} textAnchor="middle" fontSize="18">{activeBudget.emoji}</text>
                  <text x={cx} y={cy + 12} textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="700">500,000 ฿</text>
                  <text x={cx} y={cy + 29} textAnchor="middle" fill="#0d9488" fontSize="10.5" fontWeight="700">เลือกอยู่ {activePct}%</text>
                </svg>

                <div className="budget-list">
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
                        <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{p}%</span>
                        <span className="budget-amt">{fmtTHB(item.amount)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="budget-detail-box">
                <div style={{ fontWeight: 700, color: 'var(--dark-blue)', marginBottom: '0.2rem' }}>
                  {activeBudget.emoji} {activeBudget.name} — {fmtTHB(activeBudget.amount)} ({activePct}%)
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{activeBudget.desc}</div>
              </div>
            </div>

            {/* Right: Visual Deal & Money Flow SVG Diagram */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)', marginBottom: '0.2rem' }}>
                  🤝 แผนภาพโครงสร้างดีล &amp; การบริหารเงินกองกลาง (~500,000 ฿)
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                  เมื่อตกลงกับ PetThonglor แล้ว เงินกองกลางจะอยู่ในมือ บริหารงานคล่องตัวโดยแจ้งรายการใช้จ่ายให้ รพ. ทราบอย่างโปร่งใส
                </p>

                <svg
                  viewBox="0 0 520 335"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label="แผนภาพโครงสร้างดีลและการไหลของเงินกองกลาง 500,000 บาท"
                >
                  <defs>
                    <marker id="deal-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                    </marker>
                  </defs>

                  {/* Top 2 Partner Sources */}
                  <rect x="12" y="10" width="232" height="72" rx="10" fill="#0f172a" />
                  <text x="128" y="33" textAnchor="middle" fill="#2dd4bf" fontSize="11.5" fontWeight="700">🏢 ฝั่ง FondTech (50%)</text>
                  <text x="128" y="53" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">250,000 ฿</text>
                  <text x="128" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.8">เงินเฉพาะโครงการ (หลังลงนามร่วม)</text>

                  <rect x="276" y="10" width="232" height="72" rx="10" fill="#0d9488" />
                  <text x="392" y="33" textAnchor="middle" fill="#ccfbf1" fontSize="11.5" fontWeight="700">🏥 ฝั่ง PetThonglor (50%)</text>
                  <text x="392" y="53" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">250,000 ฿</text>
                  <text x="392" y="70" textAnchor="middle" fill="#f0fdfa" fontSize="9.8">บจก. ทุน 18 ล้าน · อนุมัติคล่องตัว</text>

                  {/* Arrows merging to Project Pool */}
                  <line x1="128" y1="82" x2="215" y2="112" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#deal-arr)" />
                  <line x1="392" y1="82" x2="305" y2="112" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#deal-arr)" />

                  {/* Middle: 500k Pool in Hand */}
                  <rect x="38" y="116" width="444" height="84" rx="12" fill="#f0fdfa" stroke="#0d9488" strokeWidth="2.5" />
                  <text x="260" y="140" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
                    🏦 เงินกองกลางโครงการในมือ ~500,000 ฿
                  </text>
                  <text x="260" y="161" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">
                    📢 ไม่ต้องขออนุมัติ PetThonglor ทุกรอบที่เบิกจ่าย
                  </text>
                  <text x="260" y="182" textAnchor="middle" fill="#374151" fontSize="10.2">
                    เพียงแจ้งรายการและยอดที่จะใช้ให้ PetThonglor ทราบอย่างโปร่งใส · เบิกตามแผนงาน 6 ก้อน
                  </text>

                  {/* Arrow down to P'Ping & Execution */}
                  <line x1="260" y1="200" x2="260" y2="226" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#deal-arr)" />

                  {/* Bottom: Execution & P'Ping Deal */}
                  <rect x="12" y="232" width="496" height="92" rx="12" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
                  <text x="260" y="255" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">
                    🔧 การจ่ายงานพัฒนา &amp; ดีลกับพี่ปิ๊ง (P’Ping)
                  </text>
                  <text x="260" y="276" textAnchor="middle" fill="#374151" fontSize="10.4">
                    • แกนหลัก: จ่ายตามจริงทีละ Build + ส่งมอบไฟล์ทำซ้ำได้ + เซ็นสิทธิ์ไฟล์ก่อนจ่ายงวดแรก
                  </text>
                  <text x="260" y="295" textAnchor="middle" fill="#374151" fontSize="10.4">
                    • ทางเลือกเสริม 3x (สระกำไร 15%): คุมด้วยราคากลาง 3 ขั้น + เงินสดขั้นต่ำ 10% + หักยอดเมื่อได้ทุน TED
                  </text>
                  <text x="260" y="313" textAnchor="middle" fill="#0f766e" fontSize="10.2" fontWeight="700">
                    • แยกสัญญาเฉพาะโครงการ (ไม่มีสิทธิ์ในหุ้น/คลังกลาง) · ปิดโครงการจ่ายไม่เกินเงินคงเหลือจริง
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Diagram A: Project Stop-Loss Decision Logic Flowchart */}
          <div className="card" style={{ marginBottom: '1.5rem', borderTop: '5px solid var(--dark-blue)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.9rem' }}>
              <div>
                <span className="badge badge-teal" style={{ marginBottom: '0.35rem' }}>
                  🛡️ กลไก Project Stop-Loss (พิจารณาทีละรอบทดสอบ)
                </span>
                <h3 style={{ fontSize: '1.12rem', color: 'var(--dark-blue)' }}>
                  เราควบคุมความเสี่ยงระหว่างพัฒนาอย่างไร? (Phase-by-Phase Decision Logic)
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  ให้ทุนไปทีละรอบทดสอบที่ตอบคำถามได้ — ไม่เบิร์นเงินก้อนเดียวจบ และหยุดได้ทันทีเมื่อผลไม่คุ้มลงทุนต่อ
                </p>
              </div>
              <button
                type="button"
                className="deep-link-btn"
                onClick={() => onNavigateCeo('budget')}
              >
                🧮 ลองปรับตัวเลขในเครื่องจำลอง (CEO Dashboard) →
              </button>
            </div>

            <div className="arch-svg-wrap">
              <svg
                viewBox="0 0 940 225"
                style={{ width: '100%', minWidth: '740px', height: 'auto', display: 'block' }}
                role="img"
                aria-label="แผนภาพขั้นตอนการตัดสินใจ Project Stop-Loss ในแต่ละเฟส"
              >
                <defs>
                  <marker id="sl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                  </marker>
                  <marker id="sl-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#ca8a04" />
                  </marker>
                  <marker id="sl-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
                  </marker>
                </defs>

                {/* Step 1: Pre-Round Lock */}
                <rect x="10" y="45" width="215" height="135" rx="14" fill="#0f172a" />
                <text x="117" y="75" textAnchor="middle" fontSize="22">🔒</text>
                <text x="117" y="99" textAnchor="middle" fill="#2dd4bf" fontSize="12.5" fontWeight="700">1. ล็อกกติกาก่อนเริ่มรอบ</text>
                <text x="117" y="120" textAnchor="middle" fill="#ffffff" fontSize="10.5">• โจทย์ทดสอบ &amp; เกณฑ์ผ่าน</text>
                <text x="117" y="138" textAnchor="middle" fill="#ffffff" fontSize="10.5">• ใบเสนอราคาจนได้ผล</text>
                <text x="117" y="156" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700">• เพดานขาดทุนสะสม (Stop-Loss)</text>

                <line x1="225" y1="112" x2="262" y2="112" stroke="#0d9488" strokeWidth="2.8" markerEnd="url(#sl-arr)" />

                {/* Step 2: Build & Test */}
                <rect x="268" y="45" width="205" height="135" rx="14" fill="#f0fdfa" stroke="#0d9488" strokeWidth="2.2" />
                <text x="370" y="75" textAnchor="middle" fontSize="22">🔧</text>
                <text x="370" y="99" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">2. พัฒนา &amp; เก็บหลักฐาน</text>
                <text x="370" y="121" textAnchor="middle" fill="#374151" fontSize="10.5">ทำงานและทดสอบตามรอบ</text>
                <text x="370" y="140" textAnchor="middle" fill="#0f766e" fontSize="10.5" fontWeight="700">สะสมยอดใช้จ่ายข้ามรอบ</text>
                <text x="370" y="158" textAnchor="middle" fill="#4b5563" fontSize="10">(Carry Forward ทุกรายการ)</text>

                <line x1="473" y1="112" x2="508" y2="112" stroke="#0d9488" strokeWidth="2.8" markerEnd="url(#sl-arr)" />

                {/* Gate Circle */}
                <circle cx="545" cy="112" r="34" fill="#0f172a" stroke="#2dd4bf" strokeWidth="3" />
                <text x="545" y="106" textAnchor="middle" fontSize="16">🚦</text>
                <text x="545" y="125" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">ตรวจผล</text>

                {/* Branch 1: Continue */}
                <path d="M 575 94 L 620 42 L 642 42" fill="none" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#sl-arr)" />
                <rect x="648" y="12" width="282" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.6" />
                <text x="664" y="34" fill="#166534" fontSize="12" fontWeight="700">✅ Continue (ไปต่อรอบถัดไป)</text>
                <text x="664" y="53" fill="#14532d" fontSize="10.2">ผลผ่านเกณฑ์ → ปลดล็อกงบและตั้งเพดานรอบใหม่</text>

                {/* Branch 2: Repeat */}
                <line x1="579" y1="112" x2="642" y2="112" stroke="#ca8a04" strokeWidth="2.5" markerEnd="url(#sl-arr-warn)" />
                <rect x="648" y="83" width="282" height="58" rx="10" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.6" />
                <text x="664" y="105" fill="#854d0e" fontSize="12" fontWeight="700">🔄 Repeat (แก้เฉพาะจุดแล้วเทสต์ซ้ำ)</text>
                <text x="664" y="124" fill="#713f12" fontSize="10.2">ต้องมีวิธีแก้ชัด + ยอดรวมยังอยู่ใต้เพดาน Stop-Loss</text>

                {/* Branch 3: Stop */}
                <path d="M 575 130 L 620 183 L 642 183" fill="none" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#sl-arr-red)" />
                <rect x="648" y="154" width="282" height="58" rx="10" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.6" />
                <text x="664" y="176" fill="#991b1b" fontSize="12" fontWeight="700">⛔ Stop (หยุดก่อนออกคำสั่งซื้อใหม่)</text>
                <text x="664" y="195" fill="#7f1d1d" fontSize="10.2">ไม่คุ้มไปต่อ หรือค่าแก้ทะลุเพดาน → รักษางบที่เหลือ</text>
              </svg>
            </div>
          </div>

          {/* Diagram B: 4-Round PetGuard ICU Phase-Gate Pipeline */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.08rem', color: 'var(--dark-blue)', marginBottom: '0.25rem' }}>
              🚦 4 รอบทดสอบหลักของ PetGuard ICU (ด่านตรวจผลทีละเฟสก่อนปล่อยงบขั้นต่อไป)
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              แต่ละรอบต้องตอบคำถามสำคัญให้ได้ก่อนขยับไปขั้นถัดไป (ไม่ต้องรอให้ครบ 12 เดือนถึงจะรู้ว่าเวิร์กหรือไม่)
            </p>

            <div className="arch-svg-wrap" style={{ marginBottom: '0.9rem' }}>
              <svg
                viewBox="0 0 940 185"
                style={{ width: '100%', minWidth: '740px', height: 'auto', display: 'block' }}
                role="img"
                aria-label="แผนภาพ 4 รอบทดสอบหลักของ PetGuard ICU"
              >
                <defs>
                  <marker id="rd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                  </marker>
                </defs>

                {projectStopLoss.icuRounds.map((rd, idx) => {
                  const x = 10 + idx * 236;
                  const isFinal = idx === 3;
                  return (
                    <g key={rd.round}>
                      <rect
                        x={x}
                        y="10"
                        width="210"
                        height="165"
                        rx="14"
                        fill={isFinal ? '#0f172a' : idx === 0 ? '#f0fdfa' : '#ffffff'}
                        stroke={isFinal ? '#0f172a' : '#0d9488'}
                        strokeWidth="2"
                      />
                      <circle cx={x + 36} cy="42" r="20" fill={isFinal ? '#0d9488' : '#ccfbf1'} />
                      <text x={x + 36} y="49" textAnchor="middle" fontSize="18">{rd.emoji}</text>
                      <text x={x + 66} y="37" fill={isFinal ? '#2dd4bf' : '#0d9488'} fontSize="10.5" fontWeight="700">
                        {rd.round}
                      </text>
                      <text x={x + 66} y="53" fill={isFinal ? '#ffffff' : '#0f172a'} fontSize="12.5" fontWeight="700">
                        {rd.name}
                      </text>

                      {/* Gate Question Pill */}
                      <rect
                        x={x + 12}
                        y="70"
                        width="186"
                        height="36"
                        rx="8"
                        fill={isFinal ? 'rgba(45,212,191,0.16)' : '#f8fafc'}
                        stroke={isFinal ? '#2dd4bf' : '#e2e8f0'}
                      />
                      <text x={x + 105} y="86" textAnchor="middle" fill={isFinal ? '#2dd4bf' : '#0f766e'} fontSize="9.2" fontWeight="700">
                        คำถามด่าน Gate {idx + 1}:
                      </text>
                      <text x={x + 105} y="100" textAnchor="middle" fill={isFinal ? '#ffffff' : '#0f172a'} fontSize="9.2" fontWeight="600">
                        {rd.gate}
                      </text>

                      <text x={x + 105} y="124" textAnchor="middle" fill={isFinal ? '#cbd5e1' : '#4b5563'} fontSize="9.1">
                        {rd.detail.slice(0, 34)}
                      </text>
                      <text x={x + 105} y="138" textAnchor="middle" fill={isFinal ? '#cbd5e1' : '#4b5563'} fontSize="9.1">
                        {rd.detail.slice(34)}
                      </text>

                      {/* Stepping Stop-Loss Cap Pill */}
                      <rect
                        x={x + 28}
                        y="147"
                        width="154"
                        height="20"
                        rx="10"
                        fill={isFinal ? 'rgba(220,38,38,0.22)' : '#fef2f2'}
                        stroke={isFinal ? '#fca5a5' : '#fecaca'}
                      />
                      <text x={x + 105} y="160.5" textAnchor="middle" fill={isFinal ? '#fecaca' : '#b91c1c'} fontSize="9.2" fontWeight="700">
                        🛡️ {rd.capLabel}
                      </text>

                      {idx < 3 && (
                        <line
                          x1={x + 210}
                          y1="92"
                          x2={x + 230}
                          y2="92"
                          stroke="#0d9488"
                          strokeWidth="2.5"
                          markerEnd="url(#rd-arr)"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="clinical-callout" style={{ padding: '0.8rem 1rem', fontSize: '0.82rem' }}>
              <strong>🗺️ Pressing Sense ใช้หลักการเดียวกันแบบแยกหลักฐาน:</strong> รอบแรกพิสูจน์แผนที่แรงกดมาตรฐาน → รอบถัดไปเช็กว่าผู้ดูแลตีความแผนที่คู่ก่อน-หลังพลิกตัวได้จริงไหม → ทบทวนผลและต้นทุนก่อนตัดสินใจ Pilot
            </div>
          </div>

          {/* Diagram C: PetGuard ICU Happy Path vs Unhappy Path Interactive Walkthrough */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
              <div>
                <span className="badge badge-dark" style={{ marginBottom: '0.35rem' }}>
                  🧭 ตัวอย่างสถานการณ์จริง (PetGuard ICU) · ตัวเลขสมมติรอราคาเทสต์จริง
                </span>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--dark-blue)' }}>
                  เทียบให้เห็นภาพ: 😊 Happy Path (ผ่านตามแผน) vs. 🛑 Unhappy Path (Stop-Loss ทำงาน)
                </h3>
              </div>

              <div className="btn-group">
                <button
                  type="button"
                  className={`btn-tab ${pathView === 'both' ? 'active' : ''}`}
                  style={{ padding: '0.35rem 0.78rem', fontSize: '0.78rem' }}
                  onClick={() => setPathView('both')}
                >
                  🔀 เทียบ 2 เส้นทาง
                </button>
                <button
                  type="button"
                  className={`btn-tab ${pathView === 'happy' ? 'active' : ''}`}
                  style={{ padding: '0.35rem 0.78rem', fontSize: '0.78rem' }}
                  onClick={() => setPathView('happy')}
                >
                  😊 Happy Path
                </button>
                <button
                  type="button"
                  className={`btn-tab ${pathView === 'unhappy' ? 'active' : ''}`}
                  style={{ padding: '0.35rem 0.78rem', fontSize: '0.78rem' }}
                  onClick={() => setPathView('unhappy')}
                >
                  🛑 Unhappy Path
                </button>
              </div>
            </div>

            <div className="clinical-callout" style={{ padding: '0.8rem 1rem', fontSize: '0.82rem', marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--dark-blue)', marginBottom: '0.25rem' }}>
                🪜 {projectStopLoss.steppingRule.title}
              </div>
              <div style={{ color: 'var(--primary-hover)', fontWeight: 700, marginBottom: '0.2rem' }}>
                📐 {projectStopLoss.steppingRule.formula}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.79rem' }}>
                {projectStopLoss.steppingRule.note}
              </div>
            </div>

            <div
              className="path-compare-grid"
              style={pathView !== 'both' ? { gridTemplateColumns: '1fr' } : undefined}
            >
              {/* Happy Path */}
              {(pathView === 'both' || pathView === 'happy') && (
                <div className="path-card happy">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <h4 style={{ fontSize: '1rem', color: 'var(--dark-blue)' }}>😊 Happy Path: ผ่านทุกด่าน → ถึง TRL 7</h4>
                    <span className="badge badge-ok">ใช้งบตามแผน ~320k / 500k</span>
                  </div>

                  <div className="path-step-list">
                    {projectStopLoss.happyPath.map((s, idx) => (
                      <div
                        className={`path-step-item ${idx === 3 ? 'win-highlight' : ''}`}
                        key={s.step}
                      >
                        <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{s.emoji}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                            <strong style={{ fontSize: '0.86rem', color: 'var(--dark-blue)' }}>{s.step}</strong>
                            <span className="badge badge-ok">{s.status}</span>
                          </div>
                          <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary-hover)', margin: '0.15rem 0' }}>
                            💰 {s.spend}
                          </div>
                          <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>{s.note}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ fontSize: '0.77rem', color: 'var(--primary-hover)', fontWeight: 700 }}>
                    📊 การใช้งบสะสมเทียบเพดานโครงการ 500,000 ฿:
                  </div>
                  <div className="savings-bar">
                    <div className="savings-kept" style={{ width: '64%' }}>ใช้จริงตามผลผ่านด่าน ~320k</div>
                    <div style={{ width: '36%', background: '#e2e8f0', color: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      เหลือสำหรับ PS/สำรอง ~180k
                    </div>
                  </div>
                </div>
              )}

              {/* Unhappy Path (Interactive Scenario Selector: Fail at Round 2 / Round 3 / Round 4) */}
              {(pathView === 'both' || pathView === 'unhappy') && (
                <div className="path-card unhappy">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <h4 style={{ fontSize: '1rem', color: 'var(--dark-blue)' }}>
                      🛑 Unhappy Path: {activeUnhappyScenario.headline}
                    </h4>
                    <span className="badge badge-danger">{activeUnhappyScenario.capBadge}</span>
                  </div>

                  <div className="btn-group" style={{ gap: '0.35rem' }} role="tablist" aria-label="เลือกกรณีไม่ผ่านในแต่ละรอบ">
                    {projectStopLoss.unhappyScenarios.map((sc) => (
                      <button
                        key={sc.id}
                        type="button"
                        role="tab"
                        aria-selected={unhappyScenarioId === sc.id}
                        className={`btn-tab ${unhappyScenarioId === sc.id ? 'active' : ''}`}
                        style={{ padding: '0.3rem 0.65rem', fontSize: '0.74rem' }}
                        onClick={() => setUnhappyScenarioId(sc.id)}
                      >
                        {sc.tabLabel}
                      </button>
                    ))}
                  </div>

                  <div className="path-step-list">
                    {activeUnhappyScenario.steps.map((s) => (
                      <div
                        className={`path-step-item ${
                          s.highlight === 'repeat'
                            ? 'repeat-highlight'
                            : s.highlight === 'stop'
                              ? 'stop-highlight'
                              : ''
                        }`}
                        key={s.step}
                      >
                        <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{s.emoji}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                            <strong style={{ fontSize: '0.86rem', color: 'var(--dark-blue)' }}>{s.step}</strong>
                            <span className={`badge badge-${s.badgeType}`}>
                              {s.status}
                            </span>
                          </div>
                          <div
                            style={{
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              color: s.badgeType === 'danger' ? 'var(--status-danger)' : 'var(--dark-blue)',
                              margin: '0.15rem 0'
                            }}
                          >
                            💰 {s.spend}
                          </div>
                          <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>{s.note}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ fontSize: '0.77rem', color: 'var(--status-danger)', fontWeight: 700 }}>
                    🛡️ ผลของการมีเพดานขั้นบันได (หยุดก่อนเงินหมด 500,000 ฿):
                  </div>
                  <div className="savings-bar">
                    <div className="savings-spent" style={{ width: `${activeUnhappyScenario.spentPct}%` }}>
                      {activeUnhappyScenario.spentBarLabel}
                    </div>
                    <div className="savings-kept" style={{ width: `${activeUnhappyScenario.savedPct}%` }}>
                      {activeUnhappyScenario.savedBarLabel}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    ⚖️ <strong>กติกาปิดบัญชีทางเลือก 3x (พี่ปิ๊ง):</strong> {settlementExample.subtitle} (เช่น เพดานสะสม 210k แต่เงินกองกลางเหลือ 100k → จ่ายสูงสุด 100k ตัดทิ้ง 110k)
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
