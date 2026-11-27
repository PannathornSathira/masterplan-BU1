import { ADVISOR_BRIEF_DATA } from '../../data/advisorBriefData';

export function InitialPrototypeSpec() {
  const {
    sharedMatBanner,
    hardwareTracks,
    softwareOverview,
    buildSequence
  } = ADVISOR_BRIEF_DATA.initialPrototypeSpec;

  const { icu, ps } = hardwareTracks;

  return (
    <section className="band band-gray" id="advisor-prototype-spec">
      <div className="band-inner">
        <div className="section-head-center">
          <span className="section-tag">6. 🛠️ Initial Prototype Spec (ฉบับร่าง 27 พ.ย. 2026)</span>
          <h2 className="section-title">แนวทางพัฒนา &amp; สเปกต้นแบบชุดแรก (ก่อนลงเก็บความต้องการเพิ่ม)</h2>
          <p className="section-subtitle">
            แยกภาพคอนเซปต์ฮาร์ดแวร์และเซนเซอร์ของ <strong>PetGuard ICU</strong> และ <strong>Pressing Sense</strong> ให้เห็นชัดว่าชิ้นไหนวัดอะไรและใช้ในเทสต์แรก
          </p>
        </div>

        {/* Shared 8-Zone Pressure Mat Highlight Banner */}
        <div className="clinical-callout" style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--dark-blue)', marginBottom: '0.2rem' }}>
            🧩 จุดร่วมสำคัญของฮาร์ดแวร์: ใช้แผ่นวัดแรงกด 8 โซน (FSRs) สเปกเดียวกันทั้ง 2 ผลิตภัณฑ์ในเทสต์แรก
          </div>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{sharedMatBanner}</p>
        </div>

        {/* PART 1: PetGuard ICU Hardware Concept + Callout Arrows + Sensor Breakdown */}
        <div className="spec-track-card icu" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.22rem', color: 'var(--dark-blue)' }}>{icu.title} — ภาพคอนเซปต์ &amp; เซนเซอร์แต่ละจุด</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{icu.subtitle}</p>
            </div>
            <span className="badge badge-dark">{icu.badge}</span>
          </div>

          <div className="spec-split-grid" style={{ marginBottom: 0, alignItems: 'start' }}>
            {/* Left: Generated Concept Image with Pinpoint SVG Callout Arrows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="concept-figure">
                <img
                  src={icu.image}
                  alt="ภาพคอนเซปต์ฮาร์ดแวร์ PetGuard ICU พร้อมตำแหน่งเซนเซอร์"
                />
                <svg
                  className="concept-overlay-svg"
                  viewBox="0 0 1000 562"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden="true"
                >
                  <defs>
                    <marker id="icu-pin-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                    </marker>
                    <marker id="icu-dark-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a" />
                    </marker>
                  </defs>

                  {/* ① 8-Zone Pressure Mat (bottom-left callout -> mat edge) */}
                  <line x1="255" y1="504" x2="345" y2="432" stroke="#0d9488" strokeWidth="3.5" markerEnd="url(#icu-pin-arr)" />
                  <rect x="14" y="476" width="286" height="58" rx="14" fill="#0d9488" />
                  <text x="157" y="500" textAnchor="middle" fill="#ffffff" fontSize="15.5" fontWeight="700">
                    ① แผ่นวัดแรงกด 8 โซน
                  </text>
                  <text x="157" y="522" textAnchor="middle" fill="#ccfbf1" fontSize="12.5" fontWeight="700">
                    ♻️ Fall risk - กทปส
                  </text>

                  {/* ② AI / USB Camera (top-left callout -> camera) */}
                  <line x1="175" y1="86" x2="215" y2="118" stroke="#0f172a" strokeWidth="3.5" markerEnd="url(#icu-dark-arr)" />
                  <rect x="14" y="18" width="242" height="58" rx="14" fill="#0f172a" />
                  <text x="135" y="42" textAnchor="middle" fill="#ffffff" fontSize="15.5" fontWeight="700">
                    ② กล้อง AI / USB อ้างอิง
                  </text>
                  <text x="135" y="64" textAnchor="middle" fill="#2dd4bf" fontSize="12.5" fontWeight="700">
                    ♻️ Fall risk - กทปส
                  </text>

                  {/* ③ mmWave Radar (top-right-center -> radar module) */}
                  <line x1="585" y1="68" x2="508" y2="130" stroke="#0d9488" strokeWidth="3.5" markerEnd="url(#icu-pin-arr)" />
                  <rect x="556" y="20" width="248" height="44" rx="22" fill="#0d9488" />
                  <text x="680" y="47" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">
                    ③ mmWave (24G / 60-77G)
                  </text>

                  {/* ④ Reader & Test PC (right-top -> laptop/reader) */}
                  <line x1="870" y1="138" x2="825" y2="178" stroke="#0f172a" strokeWidth="3.5" markerEnd="url(#icu-dark-arr)" />
                  <rect x="752" y="88" width="234" height="44" rx="22" fill="#0f172a" />
                  <text x="869" y="115" textAnchor="middle" fill="#2dd4bf" fontSize="16" fontWeight="700">
                    ④ ตัวอ่าน + Test PC
                  </text>
                </svg>
              </div>

              <div className="spec-subbox later">
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--dark-blue)' }}>
                  🔬 เฟสวิจัยถัดไปของ PetGuard ICU (ยังไม่ใส่ในเทสต์แรก):
                </div>
                {icu.laterOptions.map((opt) => (
                  <div key={opt.name} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>{opt.emoji} {opt.name}:</strong> {opt.measures}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Sensor-by-Sensor Spec Breakdown */}
            <div className="sensor-spec-list">
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--primary-hover)' }}>
                ✅ เซนเซอร์และชิ้นส่วนที่วางแผนใช้ในเทสต์แรก (PetGuard ICU):
              </div>
              {icu.sensors.map((s) => (
                <div className="sensor-spec-row first-test" key={s.name}>
                  <span className="sensor-pin">{s.pin}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '0.88rem', color: 'var(--dark-blue)' }}>
                        {s.emoji} {s.name}
                      </strong>
                      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                        {s.sourceTag && <span className="badge badge-dark">{s.sourceTag}</span>}
                        <span className="badge badge-ok">{s.phaseLabel}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', marginTop: '0.22rem' }}>
                      <strong>ใช้วัดอะไร:</strong> {s.measures}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PART 2: Pressing Sense Hardware Concept + Callout Arrows + Sensor Breakdown */}
        <div className="spec-track-card ps" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.22rem', color: 'var(--dark-blue)' }}>{ps.title} — ภาพคอนเซปต์ &amp; เซนเซอร์แต่ละจุด</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{ps.subtitle}</p>
            </div>
            <span className="badge badge-teal">{ps.badge}</span>
          </div>

          <div className="spec-split-grid" style={{ marginBottom: 0, alignItems: 'start' }}>
            {/* Left: Generated Concept Image with Pinpoint SVG Callout Arrows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="concept-figure">
                <img
                  src={ps.image}
                  alt="ภาพคอนเซปต์ฮาร์ดแวร์ Pressing Sense สำหรับ Gait Analysis และวัดแรงกด 8 โซน"
                />
                <svg
                  className="concept-overlay-svg"
                  viewBox="0 0 1000 562"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden="true"
                >
                  <defs>
                    <marker id="ps-pin-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                    </marker>
                    <marker id="ps-dark-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a" />
                    </marker>
                  </defs>

                  {/* ① 8-Zone Pressure Mat (bottom-left -> mat) */}
                  <line x1="258" y1="504" x2="345" y2="424" stroke="#0d9488" strokeWidth="3.5" markerEnd="url(#ps-pin-arr)" />
                  <rect x="14" y="476" width="286" height="58" rx="14" fill="#0d9488" />
                  <text x="157" y="500" textAnchor="middle" fill="#ffffff" fontSize="15.5" fontWeight="700">
                    ① แผ่น 8 โซน (สเปกเดียวกับ ICU)
                  </text>
                  <text x="157" y="522" textAnchor="middle" fill="#ccfbf1" fontSize="12.5" fontWeight="700">
                    ♻️ Fall risk - กทปส
                  </text>

                  {/* ② AI Camera (top-center -> tripod AI camera) */}
                  <line x1="365" y1="62" x2="296" y2="82" stroke="#0f172a" strokeWidth="3.5" markerEnd="url(#ps-dark-arr)" />
                  <rect x="366" y="18" width="272" height="58" rx="14" fill="#0f172a" />
                  <text x="502" y="42" textAnchor="middle" fill="#ffffff" fontSize="15.5" fontWeight="700">
                    ② กล้อง AI (Gait Analysis)
                  </text>
                  <text x="502" y="64" textAnchor="middle" fill="#2dd4bf" fontSize="12.5" fontWeight="700">
                    ♻️ Fall risk - กทปส
                  </text>

                  {/* ③ Shared Reader Box (bottom-right -> reader box) */}
                  <line x1="685" y1="494" x2="658" y2="452" stroke="#0d9488" strokeWidth="3.5" markerEnd="url(#ps-pin-arr)" />
                  <rect x="556" y="496" width="254" height="44" rx="22" fill="#0d9488" />
                  <text x="683" y="523" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">
                    ③ ตัวอ่านร่วม (ADS1115 + Pi)
                  </text>

                  {/* ④ Test PC (top-right -> laptop) */}
                  <line x1="855" y1="90" x2="826" y2="146" stroke="#0f172a" strokeWidth="3.5" markerEnd="url(#ps-dark-arr)" />
                  <rect x="734" y="34" width="248" height="44" rx="22" fill="#0f172a" />
                  <text x="858" y="61" textAnchor="middle" fill="#2dd4bf" fontSize="16" fontWeight="700">
                    ④ Test PC (ซอฟต์แวร์กลาง)
                  </text>
                </svg>
              </div>

              <div className="spec-subbox later">
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--dark-blue)' }}>
                  🔬 ทางเลือกอัปเกรดของ Pressing Sense (หลังเห็นผลเทสต์แรก):
                </div>
                {ps.laterOptions.map((opt) => (
                  <div key={opt.name} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>{opt.emoji} {opt.name}:</strong> {opt.measures}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Sensor-by-Sensor Spec Breakdown */}
            <div className="sensor-spec-list">
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--primary-hover)' }}>
                ✅ เซนเซอร์และชิ้นส่วนที่วางแผนใช้ในเทสต์แรก (Pressing Sense):
              </div>
              {ps.sensors.map((s) => (
                <div className="sensor-spec-row first-test" key={s.name}>
                  <span className="sensor-pin">{s.pin}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '0.88rem', color: 'var(--dark-blue)' }}>
                        {s.emoji} {s.name}
                      </strong>
                      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                        {s.sourceTag && <span className="badge badge-dark">{s.sourceTag}</span>}
                        <span className="badge badge-ok">{s.phaseLabel}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', marginTop: '0.22rem' }}>
                      <strong>ใช้วัดอะไร:</strong> {s.measures}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PART 3: Simplified Software & Data Flow Diagram (No UI Mockups) */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <span className="badge badge-dark" style={{ marginBottom: '0.35rem' }}>💻 แนวทางซอฟต์แวร์กลางร่วมกัน (Shared Software Overview)</span>
            <h3 style={{ fontSize: '1.08rem', color: 'var(--dark-blue)' }}>
              ซอฟต์แวร์กลาง 1 ชุดบน Test PC รับข้อมูลและเล่นย้อนหลังให้ทั้ง 2 ผลิตภัณฑ์
            </h3>
          </div>

          <div className="arch-svg-wrap" style={{ marginBottom: '1rem' }}>
            <svg
              viewBox="0 0 920 148"
              style={{ width: '100%', minWidth: '720px', height: 'auto', display: 'block' }}
              role="img"
              aria-label="แผนภาพการไหลของข้อมูลซอฟต์แวร์กลางร่วมระหว่าง PetGuard ICU และ Pressing Sense"
            >
              <defs>
                <marker id="sw-flow-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                </marker>
              </defs>

              {/* Inputs */}
              <rect x="10" y="14" width="218" height="120" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
              <text x="119" y="40" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">📡 สัญญาณจากเซนเซอร์</text>
              <text x="119" y="62" textAnchor="middle" fill="#374151" fontSize="10.2">• แผ่นวัดแรงกด 8 โซน (ร่วมกัน)</text>
              <text x="119" y="81" textAnchor="middle" fill="#374151" fontSize="10.2">• 24 GHz mmWave (ICU)</text>
              <text x="119" y="100" textAnchor="middle" fill="#374151" fontSize="10.2">• กล้อง RGB / AI Camera*</text>
              <text x="119" y="120" textAnchor="middle" fill="#0f766e" fontSize="9.5" fontWeight="600">พี่ปิ๊งส่ง Live Interface + Sample</text>

              <line x1="228" y1="74" x2="262" y2="74" stroke="#0d9488" strokeWidth="2.6" markerEnd="url(#sw-flow-arr)" />

              {/* Shared Core */}
              <rect x="268" y="14" width="295" height="120" rx="12" fill="#0f172a" />
              <text x="415" y="40" textAnchor="middle" fill="#2dd4bf" fontSize="12.5" fontWeight="700">💻 ซอฟต์แวร์กลาง (Local Browser App)</text>
              <text x="415" y="63" textAnchor="middle" fill="#ffffff" fontSize="10.5">• ลงเวลา (Timestamp) · บันทึก · Replay</text>
              <text x="415" y="82" textAnchor="middle" fill="#ffffff" fontSize="10.5">• จับสายหลุด/ช่องเสียเป็น Gap ชัดเจน</text>
              <text x="415" y="101" textAnchor="middle" fill="#cbd5e1" fontSize="10.2">• เก็บไฟล์ Session เวอร์ชันเดียว + Export CSV</text>
              <text x="415" y="120" textAnchor="middle" fill="#fde68a" fontSize="9.5">• แยกเก็บวิดีโอตามสิทธิ์ รพ. และสิทธิ์เทรน AI</text>

              <line x1="563" y1="50" x2="602" y2="42" stroke="#0f172a" strokeWidth="2.4" markerEnd="url(#sw-flow-arr)" />
              <line x1="563" y1="98" x2="602" y2="106" stroke="#0d9488" strokeWidth="2.4" markerEnd="url(#sw-flow-arr)" />

              {/* Outputs */}
              <rect x="608" y="10" width="302" height="58" rx="10" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
              <text x="624" y="33" fill="#0f172a" fontSize="11.5" fontWeight="700">🛏️ PetGuard ICU: ไทม์ไลน์ส่งเวร 1 เตียง</text>
              <text x="624" y="52" fill="#4b5563" fontSize="9.8">การเคลื่อนไหว + สถานะ 24G + Gap + โน้ตส่งเวร</text>

              <rect x="608" y="80" width="302" height="58" rx="10" fill="#f0fdfa" stroke="#0d9488" strokeWidth="1.8" />
              <text x="624" y="103" fill="#0f766e" fontSize="11.5" fontWeight="700">🗺️ Pressing Sense: Gait &amp; แรงกด 8 โซน</text>
              <text x="624" y="122" fill="#374151" fontSize="9.8">แรงกด/การเคลื่อนไหวเทียบเวลาคู่กับวิดีโอ Gait Analysis</text>
            </svg>
          </div>

          <div className="readiness-grid">
            <div className="detail-box">
              <h4>🛏️ บทบาทซอฟต์แวร์สำหรับ PetGuard ICU</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{softwareOverview.icuFocus}</p>
            </div>
            <div className="detail-box">
              <h4>🗺️ บทบาทซอฟต์แวร์สำหรับ Pressing Sense</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{softwareOverview.psFocus}</p>
            </div>
          </div>
        </div>

        {/* PART 4: 4-Stage Build Sequence & Acceptance */}
        <div className="card">
          <h3 style={{ fontSize: '1.06rem', color: 'var(--dark-blue)', marginBottom: '0.25rem' }}>
            🪜 ลำดับการสร้างและเกณฑ์รับมอบ 4 ขั้นตอน (Build Sequence &amp; Acceptance)
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.9rem' }}>
            พิสูจน์การอ่านสัญญาณบนโต๊ะก่อน → ทบทวนกับทีมแพทย์ → ทดสอบผ่านผ้าปู/สัตว์จริง → ทบทวน Build ถัดไปใน NPD Review
          </p>
          <div className="clinical-steps-grid">
            {buildSequence.map((b) => (
              <div className="clinical-step-card" key={b.step} style={{ boxShadow: 'none', background: 'var(--surface-alt)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.35rem' }}>{b.emoji}</span>
                  <span className="badge badge-dark">{b.step}</span>
                </div>
                <h4 style={{ fontSize: '0.94rem', color: 'var(--dark-blue)' }}>{b.title}</h4>
                <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>{b.work}</p>
                <div style={{ fontSize: '0.76rem', color: 'var(--primary-hover)', fontWeight: 600, marginTop: 'auto', paddingTop: '0.3rem', borderTop: '1px dashed var(--border-strong)' }}>
                  ✓ หลักฐานผ่านด่าน: {b.evidence}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
