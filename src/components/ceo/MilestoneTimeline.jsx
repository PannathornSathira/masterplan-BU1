import { useState } from 'react';
import { CEO_DASHBOARD_DATA } from '../../data/ceoDashboardData';

const LANE_DEFS = [
  { key: 'shared', label: '⚙️ งานร่วม', cls: 'shared' },
  { key: 'icu', label: '🛏️ PetGuard ICU', cls: '' },
  { key: 'ps', label: '🗺️ Pressing Sense', cls: 'mint' }
];

const FILTER_TABS = [
  { key: 'all', label: '🔀 ทุกเส้นทาง' },
  { key: 'icu', label: '🛏️ PetGuard ICU' },
  { key: 'ps', label: '🗺️ Pressing Sense' },
  { key: 'shared', label: '⚙️ งานร่วม' }
];

export function MilestoneTimeline() {
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const [activeLaneFilter, setActiveLaneFilter] = useState('all');

  const milestones = CEO_DASHBOARD_DATA.milestones;
  const visibleLanes = LANE_DEFS.filter(
    (l) => activeLaneFilter === 'all' || activeLaneFilter === l.key
  );
  const activeMilestone = milestones[activeMilestoneIdx];

  return (
    <section className="band band-white" id="timeline">
      <div className="band-inner">
        <div className="section-head-center">
          <span className="section-tag">🗓️ Time Stone Roadmap</span>
          <h2 className="section-title">ไทม์ไลน์หมุดหมาย 12 เดือน (คลิกแต่ละหมุดเพื่อดูรายละเอียด)</h2>
          <p className="section-subtitle">
            เห็นภาพรวม 6 ช่วงเวลาหลักแยกตามเส้นทางงานร่วม, PetGuard ICU และ Pressing Sense
          </p>
          <div style={{ marginTop: '1.1rem' }}>
            <div className="btn-group" id="timeline-filter">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`btn-tab ${activeLaneFilter === tab.key ? 'active' : ''}`}
                  onClick={() => setActiveLaneFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="timeline-wrapper">
            <div className="timeline-track">
              <div className="timeline-axis" id="timeline-axis">
                {milestones.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`stone-node ${idx === activeMilestoneIdx ? 'active' : ''}`}
                    onClick={() => setActiveMilestoneIdx(idx)}
                  >
                    <div className="stone-dot">{m.emoji}</div>
                    <div className="stone-month">{m.code} · {m.month}</div>
                    <div className="stone-title">{m.title}</div>
                    <div className="stone-trl">{m.trl}</div>
                  </button>
                ))}
              </div>

              <div className="swimlanes" id="timeline-swimlanes">
                {visibleLanes.map((lane) => (
                  <div className="swimlane-row" key={lane.key}>
                    <div className={`swimlane-label ${lane.cls}`}>{lane.label}</div>
                    <div className="swimlane-cells">
                      {milestones.map((m, idx) => (
                        <button
                          key={m.id}
                          type="button"
                          className={`swim-bar ${idx === activeMilestoneIdx ? 'highlight' : ''}`}
                          onClick={() => setActiveMilestoneIdx(idx)}
                        >
                          {m[lane.key]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="milestone-detail" id="milestone-detail">
            <div className="detail-header">
              <div>
                <span className="badge badge-teal" style={{ marginBottom: '0.4rem' }}>
                  {activeMilestone.emoji} {activeMilestone.code} · {activeMilestone.month} · {activeMilestone.trl}
                </span>
                <h3 style={{ fontSize: '1.12rem', color: 'var(--dark-blue)' }}>{activeMilestone.title}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  <strong>ผู้รับผิดชอบ:</strong> {activeMilestone.owners.join(' · ')}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                  📑 ชีต NPD Workbook:
                </div>
                {activeMilestone.npd.map((sheet) => (
                  <span className="npd-chip" key={sheet}>
                    {sheet}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-grid">
              <div className="detail-box">
                <h4>📦 สิ่งที่ต้องส่งมอบ</h4>
                <ul>
                  {activeMilestone.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="detail-box">
                <h4>✅ เกณฑ์ผ่านด่าน</h4>
                <ul>
                  {activeMilestone.exitCriteria.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="detail-box">
                <h4>🔀 สรุปแยก 2 ผลิตภัณฑ์</h4>
                <ul>
                  <li><strong>🛏️ ICU:</strong> {activeMilestone.icu}</li>
                  <li><strong>🗺️ PS:</strong> {activeMilestone.ps}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
