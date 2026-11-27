import { useState } from 'react';
import { ADVISOR_BRIEF_DATA } from '../../data/advisorBriefData';

export function ProfessorConcerns({ onNavigateCeo }) {
  const themes = ADVISOR_BRIEF_DATA.concernThemes;
  const [openIds, setOpenIds] = useState(() => new Set([themes[0].id]));

  const toggleGroup = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => setOpenIds(new Set(themes.map((t) => t.id)));
  const collapseAll = () => setOpenIds(new Set());

  return (
    <section className="band band-white" id="advisor-concerns">
      <div className="band-inner">
        <div className="section-head-center">
          <span className="section-tag">7. ❓ ตอบข้อกังวลจากการประชุม</span>
          <h2 className="section-title">เลือกเปิดดูคำตอบตามหมวดข้อกังวล</h2>
          <p className="section-subtitle">
            จัดกลุ่มเป็นเมนูพับ-เปิดตาม 3 หมวดหลัก เพื่อให้อ่านเฉพาะประเด็นที่ต้องการตรวจสอบได้ทันที พร้อมปุ่มเปิดดูรายละเอียดใน CEO Dashboard
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.55rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn-outline" onClick={expandAll}>
              📂 เปิดดูครบทุกหมวด
            </button>
            <button type="button" className="btn-outline" onClick={collapseAll}>
              📁 พับเก็บทั้งหมด
            </button>
          </div>
        </div>

        <div className="accordion-stack">
          {themes.map((theme) => {
            const isOpen = openIds.has(theme.id);
            return (
              <div className="accordion-group" key={theme.id}>
                <button
                  type="button"
                  className={`accordion-trigger ${isOpen ? 'open' : ''}`}
                  aria-expanded={isOpen}
                  onClick={() => toggleGroup(theme.id)}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                      <span className="badge badge-dark">{theme.tabEmoji} {theme.tabLabel}</span>
                      <span className="badge badge-teal">{theme.items.length} ประเด็น</span>
                    </div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--dark-blue)' }}>
                      {theme.headline}
                    </div>
                  </div>
                  <span className="accordion-chevron" aria-hidden="true">▾</span>
                </button>

                {isOpen && (
                  <div className="accordion-body">
                    <div className="concern-cards-stack">
                      {theme.items.map((item) => (
                        <article className="concern-qa-card" key={item.id}>
                          <div className="concern-qa-grid">
                            <div className="concern-q-pane">
                              <span className="badge badge-warn" style={{ alignSelf: 'flex-start' }}>
                                {item.emoji} ข้อกังวล / คำถาม
                              </span>
                              <h4>{item.concernTitle}</h4>
                              <p>{item.concernSummary}</p>
                            </div>

                            <div className="concern-a-pane">
                              <span className="badge badge-ok" style={{ alignSelf: 'flex-start' }}>
                                ✅ แผนปัจจุบันตอบ / ป้องกันอย่างไร
                              </span>
                              <h4>{item.answerTitle}</h4>
                              <ul>
                                {item.answerBullets.map((b) => (
                                  <li key={b}>{b}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="concern-qa-footer">
                            <div className="open-note-text">
                              <span>📌</span>
                              <span>
                                <strong>จุดที่ยังเปิดอยู่ (ความโปร่งใส):</strong> {item.openNote}
                              </span>
                            </div>
                            <button
                              type="button"
                              className="deep-link-btn"
                              onClick={() => onNavigateCeo(item.deepLinkSection)}
                            >
                              🧭 {item.deepLinkLabel} →
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
