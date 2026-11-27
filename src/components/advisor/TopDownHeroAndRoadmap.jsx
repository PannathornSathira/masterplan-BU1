import { ADVISOR_BRIEF_DATA } from '../../data/advisorBriefData';

export function TopDownHeroAndRoadmap({ onOpenSlides, onNavigateCeo }) {
  const { topDownFlow, quickKpis, technologyRoadmap } = ADVISOR_BRIEF_DATA;

  return (
    <>
      {/* Top-Down Hero Banner */}
      <section className="band-hero" id="advisor-intro">
        <div className="band-inner">
          <div className="hero-top">
            <div>
              <div className="hero-pills">
                <span className="pill pill-teal">🎓 สรุปสำหรับอาจารย์ที่ปรึกษา</span>
                <span className="pill pill-dark">🧭 โครงสร้าง Top-Down (ภาพใหญ่ → รายละเอียด)</span>
                <span className="pill pill-white">📅 26 พ.ย. 2026</span>
              </div>
              <h1 className="hero-title">
                ภาพรวมแผนพัฒนา <span>FondTech × PetThonglor</span> จากภาพใหญ่สู่รายละเอียด
              </h1>
              <p className="hero-lead">
                ไล่เรียงจาก <strong>แผนเทคโนโลยี 3 ปี (Exhibition → Commercialization)</strong> →{' '}
                <strong>OKR รายเดือน</strong> → <strong>ส่วนงานพัฒนา</strong> →{' '}
                <strong>ทีมปัจจุบัน &amp; พี่ปิ๊ง</strong> → <strong>งบ &amp; Stop-Loss</strong> →{' '}
                <strong>สเปกต้นแบบชุดแรก</strong> → <strong>ตอบข้อกังวลอาจารย์</strong> เพื่อให้คนที่ไม่ใช่วางแผนเองอ่านเข้าใจครบในรอบเดียว
              </p>
              <div className="hero-cta-row">
                <button type="button" className="btn-primary" onClick={onOpenSlides}>
                  🎬 เปิดโหมดสไลด์พรีเซนต์ (9 หน้า Top-Down)
                </button>
                <button type="button" className="btn-dark" onClick={() => onNavigateCeo()}>
                  🧭 เปิด CEO Dashboard (แผนฉบับเต็ม) →
                </button>
              </div>
            </div>

            {/* Visual 3-Year Top-Down Trajectory SVG */}
            <div className="hero-visual-card">
              <svg
                viewBox="0 0 540 270"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="แผนภาพเส้นทางเทคโนโลยี 3 ปีของ FondTech และ PetThonglor"
              >
                <defs>
                  <marker id="td-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                  </marker>
                </defs>
                <rect x="0" y="0" width="540" height="270" rx="12" fill="#f9fafb" />
                <text x="270" y="24" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">
                  Technology Roadmap 3 ปี (ภาพใหญ่ก่อนลงรายละเอียด)
                </text>

                {/* Year 1 */}
                <rect x="16" y="42" width="156" height="126" rx="10" fill="#f0fdfa" stroke="#0d9488" strokeWidth="2.5" />
                <rect x="30" y="52" width="128" height="20" rx="10" fill="#0d9488" />
                <text x="94" y="65" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">ปีที่ 1 · ขั้น 1x (500k)</text>
                <text x="94" y="90" textAnchor="middle" fontSize="18">🏥</text>
                <text x="94" y="110" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">TRL 3 → TRL 7</text>
                <text x="94" y="127" textAnchor="middle" fill="#374151" fontSize="9.8">ใช้งานจริง 1 เตียง ICU</text>
                <text x="94" y="142" textAnchor="middle" fill="#0f766e" fontSize="9.8" fontWeight="700">+ 🎪 ออกนิทรรศการ</text>
                <text x="94" y="158" textAnchor="middle" fill="#4b5563" fontSize="9.2">PS: Feasibility/TRL 7</text>

                <line x1="172" y1="105" x2="192" y2="105" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#td-arr)" />

                {/* Year 2 */}
                <rect x="196" y="42" width="150" height="126" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                <rect x="210" y="52" width="122" height="20" rx="10" fill="#0f172a" />
                <text x="271" y="65" textAnchor="middle" fill="#2dd4bf" fontSize="9.5" fontWeight="700">ปีที่ 2 · ขั้น 10x</text>
                <text x="271" y="90" textAnchor="middle" fontSize="18">⚙️</text>
                <text x="271" y="110" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Commercial</text>
                <text x="271" y="127" textAnchor="middle" fill="#374151" fontSize="9.8">มาตรฐาน / อย. / ล็อตแรก</text>
                <text x="271" y="142" textAnchor="middle" fill="#374151" fontSize="9.8">ระดมทุนจากผล TRL 7</text>
                <text x="271" y="158" textAnchor="middle" fill="#0f766e" fontSize="9.2" fontWeight="600">MA + SaaS นำร่อง</text>

                <line x1="346" y1="105" x2="366" y2="105" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#td-arr)" />

                {/* Year 3 */}
                <rect x="370" y="42" width="154" height="126" rx="10" fill="#0f172a" />
                <rect x="384" y="52" width="126" height="20" rx="10" fill="rgba(45,212,191,0.2)" />
                <text x="447" y="65" textAnchor="middle" fill="#2dd4bf" fontSize="9.5" fontWeight="700">ปีที่ 3 · ขั้น 100x</text>
                <text x="447" y="90" textAnchor="middle" fontSize="18">🚀</text>
                <text x="447" y="110" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">Mass Scaling</text>
                <text x="447" y="127" textAnchor="middle" fill="#cbd5e1" fontSize="9.8">ผลิตจำนวนมาก/ลดต้นทุน</text>
                <text x="447" y="142" textAnchor="middle" fill="#cbd5e1" fontSize="9.8">ขยายเครือข่าย รพ.สัตว์</text>
                <text x="447" y="158" textAnchor="middle" fill="#2dd4bf" fontSize="9.2" fontWeight="600">ICU + PS + Analytics</text>

                {/* Bottom Focus Callout */}
                <rect x="16" y="184" width="508" height="70" rx="10" fill="#ffffff" stroke="#e5e7eb" />
                <text x="270" y="206" textAnchor="middle" fill="#0d9488" fontSize="11" fontWeight="700">
                  📌 หลักคิดสำคัญ: พิสูจน์ขั้น 1x ในงบ 500k ด้วย Project Stop-Loss รายรอบ (Continue · Repeat · Stop)
                </text>
                <text x="270" y="226" textAnchor="middle" fill="#374151" fontSize="10.2">
                  PetGuard ICU (Priority 1) + Pressing Sense ใช้ซอฟต์แวร์กลางร่วมกัน · ลงขัน 50:50 มัดจำก่อนสั่งทำทุก Build
                </text>
                <text x="270" y="243" textAnchor="middle" fill="#4b5563" fontSize="9.8">
                  คลิกเลข 1–7 ด้านล่างเพื่อกระโดดไปยังแต่ละหัวข้อได้ทันที
                </text>
              </svg>
            </div>
          </div>

          {/* 4 Quick KPIs */}
          <div className="kpi-grid">
            {quickKpis.map((kpi) => (
              <div className="kpi-card" key={kpi.label}>
                <div className={`kpi-icon ${kpi.darkIcon ? 'dark' : ''}`}>{kpi.emoji}</div>
                <div>
                  <div className="kpi-label">{kpi.label}</div>
                  <div className="kpi-value">{kpi.value}</div>
                  <div className="kpi-sub">{kpi.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* 6-Step Top-Down Jump Strip */}
          <div className="topdown-strip" aria-label="ลำดับหัวข้อ Top-Down">
            {topDownFlow.map((step) => (
              <a className="topdown-step-link" key={step.num} href={step.href}>
                <span className="topdown-num">{step.num}</span>
                <span>{step.emoji} {step.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 1: 3-Year Technology Roadmap */}
      <section className="band band-white" id="advisor-roadmap">
        <div className="band-inner">
          <div className="section-head-center">
            <span className="section-tag">1. 🗺️ Technology Roadmap (3 ปี)</span>
            <h2 className="section-title">แผนเทคโนโลยีระยะ 3 ปี: ปีนี้ (Exhibition) → ปีหน้า → ปีถัดไป (Commercialization)</h2>
            <p className="section-subtitle">
              แยกขอบเขตให้ชัดว่าเงิน 500,000 ฿ ในปีที่ 1 ทำถึงแค่ไหน และต่อยอดสู่ Commercialization ในปีที่ 2–3 อย่างไร
            </p>
          </div>

          <div className="scale-grid" style={{ marginBottom: 0 }}>
            {technologyRoadmap.map((yr) => (
              <div className={`scale-card ${yr.highlight ? 'active-scope' : ''}`} key={yr.yearTag}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.5rem' }}>{yr.emoji}</span>
                  <span className={`badge ${yr.highlight ? 'badge-teal' : 'badge-dark'}`}>{yr.scaleBadge}</span>
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)' }}>{yr.yearTag}</div>
                <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)', lineHeight: 1.3 }}>{yr.title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{yr.focus}</p>
                <ul style={{ marginTop: '0.25rem' }}>
                  {yr.milestones.map((m) => (
                    <li key={m}>{m}</li>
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
