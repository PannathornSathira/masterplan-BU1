import { useEffect, useState } from 'react';
import { ADVISOR_BRIEF_DATA } from '../../data/advisorBriefData';
import { CEO_DASHBOARD_DATA } from '../../data/ceoDashboardData';

const fmtTHB = (n) => `${new Intl.NumberFormat('th-TH').format(Math.round(n))} ฿`;

export function SlideDeckOverlay({ isOpen, onClose, onNavigateCeo }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slides = ADVISOR_BRIEF_DATA.slides;
  const total = slides.length;

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setSlideIdx((prev) => Math.min(total - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideIdx((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, total]);

  if (!isOpen) return null;

  const current = slides[slideIdx];

  const renderSlideBody = () => {
    switch (slideIdx) {
      case 0:
        return (
          <div className="scale-grid" style={{ marginBottom: 0 }}>
            {ADVISOR_BRIEF_DATA.technologyRoadmap.map((yr) => (
              <div className={`scale-card ${yr.highlight ? 'active-scope' : ''}`} key={yr.yearTag}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontSize: '1.35rem' }}>{yr.emoji}</span>
                  <span className={`badge ${yr.highlight ? 'badge-teal' : 'badge-dark'}`}>{yr.scaleBadge}</span>
                </div>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)' }}>{yr.yearTag}</div>
                <h4 style={{ fontSize: '0.96rem', color: 'var(--dark-blue)' }}>{yr.title}</h4>
                <ul>
                  {yr.milestones.slice(0, 3).map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      case 1:
        return (
          <div className="okr-grid">
            {ADVISOR_BRIEF_DATA.monthlyOkrs.map((item) => (
              <div className="okr-card" key={item.period} style={{ padding: '0.95rem', boxShadow: 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)' }}>
                    {item.emoji} {item.period}
                  </span>
                  <span className="badge badge-dark">{item.trl}</span>
                </div>
                <h4 style={{ fontSize: '0.88rem', color: 'var(--dark-blue)' }}>{item.objective}</h4>
                <ul style={{ fontSize: '0.77rem' }}>
                  {item.krs.slice(0, 2).map((kr) => (
                    <li key={kr}>{kr}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      case 2:
        return (
          <div className="parts-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))' }}>
            {ADVISOR_BRIEF_DATA.developmentParts.map((part) => (
              <div className="part-card" key={part.id} style={{ padding: '1rem', boxShadow: 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.35rem' }}>{part.emoji}</span>
                  <span className="badge badge-soft">{part.budgetTag}</span>
                </div>
                <h4 style={{ fontSize: '0.92rem', color: 'var(--dark-blue)' }}>{part.title}</h4>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--primary)' }}>👤 {part.ownerTag}</div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{part.summary}</p>
              </div>
            ))}
          </div>
        );

      case 3:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="pping-spotlight" style={{ marginBottom: 0, padding: '0.9rem 1.15rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <strong style={{ fontSize: '0.95rem', color: 'var(--dark-blue)' }}>
                  🔧 พี่ปิ๊ง (P’Ping): Hardware Lead — ลง รพ. (M1) → สร้างตัวอ่าน (M2–3) → แก้ตามผลสัตว์จริง (M4–9) → Pilot &amp; บูธ (M10–12)
                </strong>
                <span className="badge badge-warn">รอสรุปสิทธิ์ไฟล์/ดีล</span>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="matrix-table" style={{ minWidth: '780px' }}>
                <thead>
                  <tr>
                    <th>บทบาท</th>
                    <th>M0–M1 (เตรียม &amp; สเปก)</th>
                    <th>M2–3 (TRL 4 แล็บ)</th>
                    <th>M4–9 (สัตว์จริง TRL 5–6)</th>
                    <th>M10–12 (TRL 7 &amp; บูธ)</th>
                  </tr>
                </thead>
                <tbody>
                  {ADVISOR_BRIEF_DATA.currentTeam.roleTimelineMatrix.map((row) => (
                    <tr key={row.id} className={row.highlight ? 'matrix-row-highlight' : ''}>
                      <td className="matrix-role-cell">
                        <strong>{row.emoji} {row.role}</strong>
                      </td>
                      <td>{row.activities.M1}</td>
                      <td>{row.activities['M2–3']}</td>
                      <td>{row.activities['M4–6']}</td>
                      <td>{row.activities['M10–12']}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 4:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            <div className="stacked-bar-track" style={{ height: '32px' }}>
              {CEO_DASHBOARD_DATA.budgetItems.map((b) => {
                const pct = Math.round((b.amount / 500000) * 100);
                return (
                  <div
                    key={b.id}
                    className="stacked-bar-seg"
                    style={{ width: `${pct}%`, background: b.color }}
                  >
                    {pct >= 10 ? `${b.emoji} ${pct}%` : ''}
                  </div>
                );
              })}
            </div>
            <div className="rules-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))' }}>
              {CEO_DASHBOARD_DATA.budgetItems.map((b) => (
                <div className="rule-card" key={b.id} style={{ padding: '0.75rem', borderTop: `4px solid ${b.color}` }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--dark-blue)' }}>{b.emoji} {b.name}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--primary-hover)' }}>{fmtTHB(b.amount)}</div>
                </div>
              ))}
            </div>
            <div className="clinical-callout">
              <strong>🏦 โครงสร้างดีล:</strong> เมื่อตกลง 50:50 กับ PetThonglor จะมีเงินกองกลาง <strong>~500,000 ฿ ในมือ</strong>{' '}
              ไม่ต้องขออนุมัติ PetThonglor ทุกรอบ แค่แจ้งรายการที่จะใช้จ่ายให้โปร่งใส · ส่วนพี่ปิ๊งจ่ายตามจริงทีละ Build (หรือทางเลือก 3x ใต้เกราะปิดโครงการจ่ายไม่เกินเงินคงเหลือจริง)
            </div>
          </div>
        );

      case 5:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="clinical-callout" style={{ padding: '0.75rem 1rem', fontSize: '0.83rem' }}>
              <strong>🪜 กติกาเพดานขั้นบันได (Stepping Stop-Loss):</strong> ล็อก <em>โจทย์ + ราคา + เพดานสะสมของรอบนั้น</em> ก่อนเริ่ม (รอบ 1 ≤ 120k → รอบ 2 ≤ 210k → รอบ 3 ≤ 280k → รอบ 4 ≤ 360k) · จบรอบเลือก{' '}
              <strong>✅ Continue</strong> · <strong>🔄 Repeat</strong> (ใต้เพดานรอบนั้น) · <strong>⛔ Stop</strong> (หยุดก่อนสั่งซื้อใหม่)
            </div>
            <div className="path-compare-grid">
              <div className="path-card happy" style={{ padding: '0.95rem', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.92rem', color: 'var(--dark-blue)' }}>😊 Happy Path (PetGuard ICU)</strong>
                  <span className="badge badge-ok">~320k → TRL 7</span>
                </div>
                <ul style={{ paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {ADVISOR_BRIEF_DATA.projectStopLoss.happyPath.map((s) => (
                    <li key={s.step}><strong>{s.emoji} {s.step}:</strong> {s.status} ({s.spend})</li>
                  ))}
                </ul>
              </div>
              <div className="path-card unhappy" style={{ padding: '0.95rem', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.92rem', color: 'var(--dark-blue)' }}>🛑 Unhappy Path (ตัวอย่างหยุดรอบ 2)</strong>
                  <span className="badge badge-danger">หยุด ≤ 210k</span>
                </div>
                <ul style={{ paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {ADVISOR_BRIEF_DATA.projectStopLoss.unhappyPath.map((s) => (
                    <li key={s.step}><strong>{s.emoji} {s.step}:</strong> {s.status} ({s.spend})</li>
                  ))}
                </ul>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  💡 หากไม่ผ่านรอบ 3 หยุด ≤ 280k (เซฟ ~220k) · ไม่ผ่านรอบ 4 หยุด ≤ 360k (เซฟ ~140k + ไม่จมทุนปี 2)
                </div>
              </div>
            </div>
          </div>
        );

      case 6: {
        const { hardwareTracks } = ADVISOR_BRIEF_DATA.initialPrototypeSpec;
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="spec-split-grid" style={{ marginBottom: 0 }}>
              <div className="spec-track-card icu" style={{ padding: '0.9rem', boxShadow: 'none', gap: '0.55rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--dark-blue)' }}>{hardwareTracks.icu.title}</strong>
                  <span className="badge badge-dark">8-Zone Mat + 24G mmWave</span>
                </div>
                <img
                  src={hardwareTracks.icu.image}
                  alt="PetGuard ICU Concept"
                  style={{ width: '100%', height: '150px', objectFit: 'contain', background: '#ffffff', borderRadius: '8px', border: '1px solid var(--border)' }}
                />
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong>✅ เทสต์แรก:</strong> แผ่น 8 โซน + กล้อง AI/USB (<strong style={{ color: 'var(--primary-hover)' }}>♻️ Fall risk - กทปส</strong>) + 24 GHz mmWave (จับการขยับ/อยู่นิ่ง)
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  🔬 <em>เฟสวิจัยถัดไป:</em> 60/77 GHz (RR/HR ช่วงพักเทียบ ECG), 16×16 Matrix, Thermal
                </div>
              </div>

              <div className="spec-track-card ps" style={{ padding: '0.9rem', boxShadow: 'none', gap: '0.55rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--dark-blue)' }}>{hardwareTracks.ps.title}</strong>
                  <span className="badge badge-teal">Gait Analysis + 8-Zone Mat</span>
                </div>
                <img
                  src={hardwareTracks.ps.image}
                  alt="Pressing Sense Concept"
                  style={{ width: '100%', height: '150px', objectFit: 'contain', background: '#ffffff', borderRadius: '8px', border: '1px solid var(--border)' }}
                />
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong>✅ เทสต์แรก:</strong> แผ่น 8 โซน + กล้อง AI ทำ Gait Analysis (<strong style={{ color: 'var(--primary-hover)' }}>♻️ Fall risk - กทปส</strong>) วัดแรงกดและการเคลื่อนไหว
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  🔬 <em>ทางเลือกทีหลัง:</em> แผ่น 16×16 (~20 mm) หาก 8 โซนพลาดรายละเอียด + สอบเทียบหน่วยแรงจริง
                </div>
              </div>
            </div>
            <div className="clinical-callout" style={{ padding: '0.65rem 1rem', fontSize: '0.79rem' }}>
              <strong>💻 ซอฟต์แวร์กลางร่วมบน Test PC:</strong> รับข้อมูล ลงเวลา บันทึก Replay จับ Gap และ Export CSV ให้ทั้ง 2 สินค้าในไฟล์ Session เวอร์ชันเดียว
            </div>
          </div>
        );
      }

      case 7:
        return (
          <div className="plain-story-grid">
            {ADVISOR_BRIEF_DATA.concernThemes.map((t) => (
              <div className="story-card" key={t.id} style={{ boxShadow: 'none', padding: '1.1rem' }}>
                <div>
                  <span className="badge badge-dark">{t.tabEmoji} {t.tabLabel}</span>
                </div>
                <h4 style={{ fontSize: '0.92rem', color: 'var(--dark-blue)' }}>{t.headline}</h4>
                <ul style={{ fontSize: '0.8rem' }}>
                  {t.items.map((it) => (
                    <li key={it.id}><strong>{it.emoji}</strong> {it.answerTitle}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      case 8:
      default:
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="readiness-grid">
              <div className="readiness-col ready" style={{ padding: '1.1rem', boxShadow: 'none' }}>
                <h4 style={{ fontSize: '0.98rem', color: 'var(--dark-blue)', marginBottom: '0.6rem' }}>✅ พร้อมแล้ว</h4>
                <ul style={{ paddingLeft: '1.1rem', fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {ADVISOR_BRIEF_DATA.readinessReady.map((r) => (
                    <li key={r.title}>
                      <strong>{r.emoji} {r.title}</strong>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="readiness-col pending" style={{ padding: '1.1rem', boxShadow: 'none' }}>
                <h4 style={{ fontSize: '0.98rem', color: 'var(--dark-blue)', marginBottom: '0.6rem' }}>⏳ ต้องปิดก่อนจ่ายบาทแรก</h4>
                <ul style={{ paddingLeft: '1.1rem', fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {ADVISOR_BRIEF_DATA.readinessPending.map((p) => (
                    <li key={p.title}>
                      <strong>{p.emoji} {p.title}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onClose();
                  onNavigateCeo();
                }}
              >
                🧭 เปิด CEO Dashboard (ดูไทม์ไลน์, TRL &amp; จำลอง Stop-Loss) →
              </button>
              <button type="button" className="btn-outline" onClick={onClose}>
                📄 กลับไปหน้าเลื่อนอ่านสรุป
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="slide-overlay" role="dialog" aria-modal="true" aria-label="โหมดสไลด์พรีเซนต์สำหรับอาจารย์">
      <div className="slide-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="badge badge-teal">🎬 โหมดสไลด์ Top-Down</span>
          <span style={{ fontSize: '0.86rem', color: '#cbd5e1' }}>
            ใช้ปุ่มลูกศร ← / → หรือกดตัวเลขด้านล่างเพื่อเปลี่ยนหน้า (Esc เพื่อออก)
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="slide-nav-btn"
            onClick={() => {
              onClose();
              onNavigateCeo();
            }}
          >
            🧭 เปิด CEO Dashboard
          </button>
          <button type="button" className="slide-nav-btn" onClick={onClose}>
            ✕ ออกจากโหมดสไลด์
          </button>
        </div>
      </div>

      <div className="slide-stage">
        <div className="slide-canvas">
          <div className="slide-header">
            <span className="section-tag" style={{ marginBottom: 0 }}>{current.tag}</span>
            <h2 className="slide-title">{current.title}</h2>
            <p className="slide-subtitle">{current.subtitle}</p>
          </div>
          <div className="slide-body">{renderSlideBody()}</div>
        </div>
      </div>

      <div className="slide-footer">
        <button
          type="button"
          className="slide-nav-btn"
          disabled={slideIdx === 0}
          onClick={() => setSlideIdx((p) => Math.max(0, p - 1))}
        >
          ← สไลด์ก่อนหน้า
        </button>

        <div className="slide-dots" aria-label="เลือกหมายเลขสไลด์">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`slide-dot ${idx === slideIdx ? 'active' : ''}`}
              onClick={() => setSlideIdx(idx)}
              aria-label={`ไปสไลด์ที่ ${idx + 1}`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="slide-nav-btn"
          disabled={slideIdx === total - 1}
          onClick={() => setSlideIdx((p) => Math.min(total - 1, p + 1))}
        >
          สไลด์ถัดไป →
        </button>
      </div>
    </div>
  );
}
