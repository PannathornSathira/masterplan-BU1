import { ADVISOR_BRIEF_DATA } from '../../data/advisorBriefData';

export function MonthlyOkrsAndParts({ onNavigateCeo }) {
  const { monthlyOkrs, developmentParts } = ADVISOR_BRIEF_DATA;

  return (
    <>
      {/* Chapter 2: OKR in Months */}
      <section className="band band-gray" id="advisor-okr">
        <div className="band-inner">
          <div className="section-head-center">
            <span className="section-tag">2. 🎯 Monthly OKRs (12 เดือน)</span>
            <h2 className="section-title">OKR รายเดือนตลอดปีที่ 1 (M0 → M12)</h2>
            <p className="section-subtitle">
              แตกเป้าหมายปีที่ 1 ออกเป็น Objective และ Key Results (KR) ที่วัดผลได้จริงในแต่ละช่วงเดือน
            </p>
          </div>

          <div className="okr-grid">
            {monthlyOkrs.map((item) => (
              <div className="okr-card" key={item.period}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                    {item.emoji} {item.period}
                  </span>
                  <span className="badge badge-dark">{item.trl}</span>
                </div>
                <h3 style={{ fontSize: '0.96rem', color: 'var(--dark-blue)', lineHeight: 1.35 }}>
                  🎯 {item.objective}
                </h3>
                <ul>
                  {item.krs.map((kr) => (
                    <li key={kr}>{kr}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button
              type="button"
              className="deep-link-btn"
              onClick={() => onNavigateCeo('timeline')}
            >
              🗓️ ดูไทม์ไลน์แบบคลิกทีละหมุด &amp; เกณฑ์ NPD ใน CEO Dashboard →
            </button>
          </div>
        </div>
      </section>

      {/* Chapter 3: Development Parts We Want */}
      <section className="band band-white" id="advisor-parts">
        <div className="band-inner">
          <div className="section-head-center">
            <span className="section-tag">3. 🧩 Development Parts</span>
            <h2 className="section-title">ส่วนงานพัฒนาที่ต้องการทั้งหมด 5 ด้าน (Hardware · Software · AI · Tester · Clinical)</h2>
            <p className="section-subtitle">
              ระบบต้องเชื่อมต่อกันครบทั้ง 5 ส่วน โดยใช้ซอฟต์แวร์กลางชุดเดียวร่วมกัน 2 สินค้าเพื่อประหยัดงบและลดงานซ้ำซ้อน
            </p>
          </div>

          {/* Visual 5-Part Pipeline SVG */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="arch-svg-wrap">
              <svg
                viewBox="0 0 960 128"
                style={{ width: '100%', minWidth: '760px', height: 'auto', display: 'block' }}
                role="img"
                aria-label="แผนภาพการเชื่อมต่อ 5 ส่วนงานพัฒนา"
              >
                <defs>
                  <marker id="part-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                  </marker>
                </defs>

                {[
                  { x: 10, fill: '#0f172a', text: '#ffffff', sub: '#2dd4bf', emoji: '🔧', title: '1. Hardware', desc: 'แผ่นวัด · ตัวอ่าน · FW' },
                  { x: 202, fill: '#f0fdfa', text: '#0f172a', sub: '#0d9488', emoji: '💻', title: '2. Software กลาง', desc: 'บันทึก · Replay · Gap' },
                  { x: 394, fill: '#ffffff', text: '#0f172a', sub: '#0d9488', emoji: '🤖', title: '3. Data & AI', desc: 'ติดฉลาก · ประเมินผล' },
                  { x: 586, fill: '#f0fdfa', text: '#0f172a', sub: '#0d9488', emoji: '🧪', title: '4. Field Tester', desc: 'หน้างาน · เช็กลิสต์ · QA' },
                  { x: 778, fill: '#0d9488', text: '#ffffff', sub: '#ccfbf1', emoji: '🩺', title: '5. Clinical', desc: 'ส่งเวรจริง · Safety Pause' }
                ].map((box, idx) => (
                  <g key={box.title}>
                    <rect
                      x={box.x}
                      y="14"
                      width="172"
                      height="98"
                      rx="12"
                      fill={box.fill}
                      stroke="#0d9488"
                      strokeWidth="1.8"
                    />
                    <text x={box.x + 86} y="42" textAnchor="middle" fontSize="20">{box.emoji}</text>
                    <text x={box.x + 86} y="68" textAnchor="middle" fill={box.text} fontSize="12.5" fontWeight="700">{box.title}</text>
                    <text x={box.x + 86} y="89" textAnchor="middle" fill={box.sub} fontSize="10.2" fontWeight="600">{box.desc}</text>
                    {idx < 4 && (
                      <line
                        x1={box.x + 172}
                        y1="63"
                        x2={box.x + 190}
                        y2="63"
                        stroke="#0d9488"
                        strokeWidth="2.5"
                        markerEnd="url(#part-arr)"
                      />
                    )}
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="parts-grid">
            {developmentParts.map((part) => (
              <div className="part-card" key={part.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.45rem' }}>{part.emoji}</span>
                  <span className="badge badge-soft">{part.budgetTag}</span>
                </div>
                <h3 style={{ fontSize: '0.98rem', color: 'var(--dark-blue)' }}>{part.title}</h3>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)' }}>
                  👤 ผู้รับผิดชอบ: {part.ownerTag}
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{part.summary}</p>
                <ul>
                  {part.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
