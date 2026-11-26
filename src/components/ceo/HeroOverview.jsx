export function HeroOverview({ onNavigateAdvisor }) {
  return (
    <section className="band-hero" id="overview">
      <div className="band-inner">
        <div className="hero-top">
          <div>
            <div className="hero-pills">
              <span className="pill pill-dark">🧭 CEO Dashboard</span>
              <span className="pill pill-teal">⏱️ 12 เดือนจากวันอนุมัติ</span>
              <span className="pill pill-dark">🥇 Priority 1: PetGuard ICU</span>
              <span className="pill pill-white">🥈 Track 2: Pressing Sense</span>
            </div>
            <h1 className="hero-title">
              แผนแม่บท <span>FondTech × PetThonglor</span> ในภาพเดียว
            </h1>
            <p className="hero-lead">
              พัฒนา <strong>🛏️ PetGuard ICU</strong> สู่การสาธิตใช้งานจริงระดับ <strong>TRL 7</strong> พร้อม{' '}
              <strong>🎪 นิทรรศการ</strong> และพัฒนา <strong>🗺️ Pressing Sense</strong> บนซอฟต์แวร์กลางร่วมกัน
              โดยทยอยอนุมัติงบทีละ Build ภายใต้เพดาน Stop-Loss
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-outline"
                onClick={onNavigateAdvisor}
              >
                ← กลับหน้าสรุปสำหรับอาจารย์ (Advisor Brief)
              </button>
            </div>
          </div>

          {/* Visual Plan-on-a-Page Illustration SVG */}
          <div className="hero-visual-card">
            <svg
              viewBox="0 0 540 275"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="แผนภาพสรุปโครงการในภาพเดียว"
            >
              <defs>
                <marker
                  id="hero-arr"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                </marker>
              </defs>
              <rect x="0" y="0" width="540" height="275" rx="12" fill="#f9fafb" />
              <text x="270" y="24" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">
                ภาพรวมเส้นทาง 12 เดือน (Plan on a Page)
              </text>

              {/* Partners Box */}
              <rect x="18" y="42" width="142" height="86" rx="10" fill="#0f172a" />
              <text x="89" y="66" textAnchor="middle" fill="#2dd4bf" fontSize="11" fontWeight="700">
                🤝 ความร่วมมือ 50/50
              </text>
              <text x="89" y="88" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
                FondTech 250k
              </text>
              <text x="89" y="106" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                × PetThonglor 250k
              </text>

              {/* Arrow to Platform */}
              <line x1="160" y1="85" x2="194" y2="85" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#hero-arr)" />

              {/* Shared Platform */}
              <rect x="200" y="42" width="140" height="86" rx="10" fill="#ffffff" stroke="#0d9488" strokeWidth="2" />
              <text x="270" y="66" textAnchor="middle" fill="#0d9488" fontSize="11" fontWeight="700">
                💻 แกนกลางร่วม
              </text>
              <text x="270" y="87" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">
                บันทึก · Replay · Gap
              </text>
              <text x="270" y="106" textAnchor="middle" fill="#4b5563" fontSize="10.5">
                งบแพลตฟอร์ม 100k
              </text>

              {/* Arrows to 2 Products */}
              <line x1="340" y1="70" x2="372" y2="58" stroke="#0f172a" strokeWidth="2" markerEnd="url(#hero-arr)" />
              <line x1="340" y1="100" x2="372" y2="112" stroke="#0d9488" strokeWidth="2" markerEnd="url(#hero-arr)" />

              {/* Product 1: ICU */}
              <rect x="378" y="38" width="146" height="44" rx="8" fill="#0f172a" />
              <text x="451" y="57" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                🛏️ PetGuard ICU (P1)
              </text>
              <text x="451" y="73" textAnchor="middle" fill="#2dd4bf" fontSize="10">
                เป้า TRL 7 · หมอเอม
              </text>

              {/* Product 2: PS */}
              <rect x="378" y="90" width="146" height="44" rx="8" fill="#0d9488" />
              <text x="451" y="109" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                🗺️ Pressing Sense
              </text>
              <text x="451" y="125" textAnchor="middle" fill="#ccfbf1" fontSize="10">
                Feasibility/TRL 7 · หมอแอร์รี่
              </text>

              {/* Bottom 5-step Mini Flow */}
              <rect x="18" y="152" width="506" height="106" rx="10" fill="#ffffff" stroke="#e5e7eb" />
              <text x="270" y="173" textAnchor="middle" fill="#0d9488" fontSize="11" fontWeight="700">
                🗺️ ลำดับการทำงานหลัก (ทำซ้ำได้ตลอดปี)
              </text>

              <line x1="65" y1="206" x2="475" y2="206" stroke="#ccfbf1" strokeWidth="4" />

              <circle cx="68" cy="206" r="18" fill="#0f172a" />
              <text x="68" y="211" textAnchor="middle" fontSize="14">🚀</text>
              <text x="68" y="240" textAnchor="middle" fill="#374151" fontSize="10" fontWeight="600">M0 อนุมัติ</text>

              <circle cx="169" cy="206" r="18" fill="#0d9488" />
              <text x="169" y="211" textAnchor="middle" fontSize="14">🔍</text>
              <text x="169" y="240" textAnchor="middle" fill="#374151" fontSize="10" fontWeight="600">M1 เก็บเคส</text>

              <circle cx="270" cy="206" r="18" fill="#0d9488" />
              <text x="270" y="211" textAnchor="middle" fontSize="14">🔧</text>
              <text x="270" y="240" textAnchor="middle" fill="#374151" fontSize="10" fontWeight="600">M2–3 แล็บ</text>

              <circle cx="371" cy="206" r="18" fill="#0d9488" />
              <text x="371" y="211" textAnchor="middle" fontSize="14">🐾</text>
              <text x="371" y="240" textAnchor="middle" fill="#374151" fontSize="10" fontWeight="600">M4–9 สัตว์จริง</text>

              <circle cx="472" cy="206" r="18" fill="#0f172a" />
              <text x="472" y="211" textAnchor="middle" fontSize="14">🏥</text>
              <text x="472" y="240" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="700">M10–12 TRL 7</text>
            </svg>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-icon">🗓️</div>
            <div>
              <div className="kpi-label">กรอบเวลาโครงการ</div>
              <div className="kpi-value">12 เดือน</div>
              <div className="kpi-sub">TRL 7 รพ. + 🎪 นิทรรศการ</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon">💰</div>
            <div>
              <div className="kpi-label">งบประมาณรวมที่เสนอ</div>
              <div className="kpi-value">500,000 ฿</div>
              <div className="kpi-sub">ฝ่ายละ 250k · สำรองกลาง 50k</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon dark">🛡️</div>
            <div>
              <div className="kpi-label">Project Stop-Loss &amp; Runway</div>
              <div className="kpi-value">ตั้งตามเทสต์แรก</div>
              <div className="kpi-sub">แยกเงินบริษัท ~110k (4.7 เดือน)</div>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon">👥</div>
            <div>
              <div className="kpi-label">โครงสร้างทีม</div>
              <div className="kpi-value">4+1 &amp; 2 แพทย์</div>
              <div className="kpi-sub">FondTech × หมอเอม &amp; หมอแอร์รี่</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
