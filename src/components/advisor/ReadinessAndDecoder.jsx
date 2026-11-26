import { ADVISOR_BRIEF_DATA } from '../../data/advisorBriefData';

export function ReadinessAndDecoder({ onNavigateCeo, onOpenSlides }) {
  const { readinessReady, readinessPending } = ADVISOR_BRIEF_DATA;

  return (
    <section className="band band-white" id="advisor-readiness">
      <div className="band-inner">
        <div className="section-head-center">
          <span className="section-tag">🚦 ความโปร่งใสก่อนเริ่มโครงการ</span>
          <h2 className="section-title">อะไร &ldquo;พร้อมแล้ว&rdquo; vs อะไร &ldquo;ต้องปิดก่อนจ่ายบาทแรก&rdquo;</h2>
          <p className="section-subtitle">
            แสดงสถานะจริงอย่างตรงไปตรงมา ก่อนเปิดเข้าไปดูรายละเอียดเชิงลึกใน CEO Dashboard
          </p>
        </div>

        <div className="readiness-grid" style={{ marginBottom: '2.25rem' }}>
          <div className="readiness-col ready">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--dark-blue)' }}>✅ พร้อมแล้ว (อนุมัติกรอบงานแล้ว)</h3>
              <span className="badge badge-ok">{readinessReady.length} รายการ</span>
            </div>
            <div className="readiness-list">
              {readinessReady.map((r) => (
                <div className="readiness-row" key={r.title}>
                  <span className="readiness-row-emoji">{r.emoji}</span>
                  <div>
                    <div className="readiness-row-title">{r.title}</div>
                    <div className="readiness-row-detail">{r.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="readiness-col pending">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--dark-blue)' }}>⏳ ยังเปิดอยู่ (ต้องปิดก่อนออก PO แรก)</h3>
              <span className="badge badge-warn">{readinessPending.length} ด่านสำคัญ</span>
            </div>
            <div className="readiness-list">
              {readinessPending.map((p) => (
                <div className="readiness-row" key={p.title}>
                  <span className="readiness-row-emoji">{p.emoji}</span>
                  <div>
                    <div className="readiness-row-title">{p.title}</div>
                    <div className="readiness-row-detail">{p.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ceo-cta-card">
          <div>
            <span className="badge badge-teal" style={{ marginBottom: '0.5rem' }}>
              🧭 เจาะลึกรายละเอียดทั้งหมด
            </span>
            <h3>ต้องการตรวจไทม์ไลน์ 12 เดือน, หลักฐาน TRL 3–7 หรือลองจำลอง Stop-Loss?</h3>
            <p>
              เปิดหน้า <strong>CEO Dashboard</strong> เพื่อดูรายละเอียดเชิงปฏิบัติการครบทุกส่วน ทั้งเช็กลิสต์ 5 ด่านก่อนจ่ายงวดแรก,
              สัดส่วนงบ 6 ก้อน, โครงสร้างทีม 4+1 &amp; 2 แพทย์ และบันทึกมติ Round 1–10
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigateCeo()}
            >
              🧭 เปิด CEO Dashboard →
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={onOpenSlides}
            >
              🎬 พรีเซนต์แบบสไลด์
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
