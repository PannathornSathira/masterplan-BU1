import { useState } from 'react';
import { CEO_DASHBOARD_DATA } from '../../data/ceoDashboardData';

export function PreBuildBlockers() {
  const [blockers, setBlockers] = useState(() =>
    CEO_DASHBOARD_DATA.blockers.map((b) => ({ ...b }))
  );

  const doneCount = blockers.filter((b) => b.done).length;

  const toggleBlocker = (idx) => {
    setBlockers((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <section className="band-teal" aria-labelledby="blocker-heading">
      <div className="band-inner">
        <div className="blocker-top">
          <div>
            <span
              className="pill"
              style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', marginBottom: '0.4rem' }}
            >
              🚦 ด่านก่อนจ่ายงวดแรก (Pre-Build Gates)
            </span>
            <h2 id="blocker-heading" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#ffffff' }}>
              5 สิ่งที่ต้องปิดให้เสร็จก่อนออกใบสั่งซื้อ Build แรก (คลิกติ๊กติดตามได้)
            </h2>
          </div>
          <div
            id="blocker-progress"
            className="pill"
            style={{ background: '#0f172a', color: '#2dd4bf', fontSize: '0.84rem' }}
          >
            ✅ ตรวจสอบแล้ว {doneCount} / {blockers.length}
          </div>
        </div>

        <div id="blocker-grid" className="blocker-grid">
          {blockers.map((b, idx) => (
            <div
              key={b.id}
              className={`blocker-item ${b.done ? 'checked' : ''}`}
              role="checkbox"
              aria-checked={b.done}
              tabIndex={0}
              onClick={() => toggleBlocker(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleBlocker(idx);
                }
              }}
            >
              <div className="blocker-row">
                <span className="blocker-emoji">{b.emoji}</span>
                <span className="blocker-check">{b.done ? '✓' : ''}</span>
              </div>
              <div className="blocker-title">{b.title}</div>
              <div className="blocker-desc">{b.desc}</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary)', marginTop: 'auto' }}>
                👤 {b.owner}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
