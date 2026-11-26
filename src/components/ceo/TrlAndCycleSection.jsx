import { useState } from 'react';
import { CEO_DASHBOARD_DATA } from '../../data/ceoDashboardData';

const NODE_COORDS = [
  { x: 170, y: 55 },
  { x: 266, y: 124 },
  { x: 230, y: 238 },
  { x: 110, y: 238 },
  { x: 74, y: 124 }
];

export function TrlAndCycleSection() {
  const [activeTrlIdx, setActiveTrlIdx] = useState(0);
  const [activeCycleIdx, setActiveCycleIdx] = useState(0);
  const [activeCycleProd, setActiveCycleProd] = useState('icu');

  const trlLevels = CEO_DASHBOARD_DATA.trlLevels;
  const activeTrl = trlLevels[activeTrlIdx];
  const cycleSteps = CEO_DASHBOARD_DATA.cycleSteps;
  const activeStep = cycleSteps[activeCycleIdx];

  const stepW = 108;
  const gap = 10;
  const baseY = 165;

  return (
    <section className="band band-gray" id="trl-cycle">
      <div className="band-inner">
        <div className="section-head-center">
          <span className="section-tag">📈 Readiness &amp; Iteration</span>
          <h2 className="section-title">บันไดความพร้อม TRL 3 → 7 และวงจรพัฒนาทำซ้ำ</h2>
          <p className="section-subtitle">
            คลิกแต่ละขั้นบันได TRL หรือจุดบนวงกลมเพื่อดูหลักฐานที่ต้องเตรียมในแต่ละรอบ
          </p>
        </div>

        <div className="two-col-grid">
          {/* Left: Visual TRL Staircase SVG */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)', marginBottom: '0.3rem' }}>
              🪜 แผนภาพบันได TRL 3 → TRL 7 (คลิกขั้นบันได)
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
              แต่ละผลิตภัณฑ์ขยับขั้นด้วยหลักฐานของตัวเองผ่าน NPD Workbook
            </p>

            <svg
              className="trl-stair-svg"
              viewBox="0 0 600 185"
              id="trl-stair-svg"
              role="img"
              aria-label="แผนภาพบันได TRL 3 ถึง 7"
            >
              {trlLevels.map((t, idx) => {
                const x = 10 + idx * (stepW + gap);
                const h = 58 + idx * 24;
                const y = baseY - h;
                const isActive = idx === activeTrlIdx;
                const fill = isActive ? '#0d9488' : idx === 4 ? '#0f172a' : '#f3f4f6';
                const stroke = isActive ? '#0f172a' : '#d1d5db';
                const txtMain = isActive || idx === 4 ? '#ffffff' : '#0f172a';
                const txtSub = isActive ? '#ccfbf1' : idx === 4 ? '#2dd4bf' : '#4b5563';

                return (
                  <g
                    key={t.level}
                    className="trl-stair-node"
                    onClick={() => setActiveTrlIdx(idx)}
                  >
                    <rect
                      x={x}
                      y={y}
                      width={stepW}
                      height={h}
                      rx="10"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isActive ? 2.5 : 1}
                    />
                    <text x={x + stepW / 2} y={y + 24} textAnchor="middle" fontSize="18">
                      {t.emoji}
                    </text>
                    <text
                      x={x + stepW / 2}
                      y={y + 43}
                      textAnchor="middle"
                      fill={txtMain}
                      fontSize="12.5"
                      fontWeight="700"
                    >
                      {t.level}
                    </text>
                    <text
                      x={x + stepW / 2}
                      y={y + 58}
                      textAnchor="middle"
                      fill={txtSub}
                      fontSize="9.5"
                      fontWeight="600"
                    >
                      {t.short}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div id="trl-content">
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--dark-blue)', marginBottom: '0.65rem' }}>
                {activeTrl.emoji} {activeTrl.title}
              </div>
              <div className="trl-compare">
                <div className="product-box icu">
                  <span className="badge badge-dark" style={{ marginBottom: '0.45rem' }}>
                    🛏️ PetGuard ICU
                  </span>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{activeTrl.icu}</p>
                </div>
                <div className="product-box ps">
                  <span className="badge badge-teal" style={{ marginBottom: '0.45rem' }}>
                    🗺️ Pressing Sense
                  </span>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{activeTrl.ps}</p>
                </div>
              </div>
            </div>

            <div className="npd-flow">
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--dark-blue)' }}>
                📑 เส้นทางหลักฐานในสมุดงาน NPD Workbook:
              </div>
              <div className="npd-flow-row">
                <div className="npd-step"><strong>02_VOC</strong> เคสจริง</div>
                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>→</span>
                <div className="npd-step"><strong>06_Req_to_Spec</strong> สเปก</div>
                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>→</span>
                <div className="npd-step"><strong>10_Test_Plan</strong> เกณฑ์วัด</div>
                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>→</span>
                <div className="npd-step"><strong>11_Beta_Trial</strong> ผล รพ.</div>
                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>→</span>
                <div className="npd-step"><strong>13_Gate_Review</strong> มติ</div>
              </div>
            </div>
          </div>

          {/* Right: 5-Step Circular Loop SVG */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)' }}>🔄 วงจรทำซ้ำ 5 ขั้นตอน</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>คลิกไอคอนบนวงกลมเพื่อดูตัวอย่าง</p>
              </div>
              <div className="btn-group" id="cycle-product-toggle">
                <button
                  type="button"
                  className={`btn-tab ${activeCycleProd === 'icu' ? 'active' : ''}`}
                  style={{ padding: '0.3rem 0.7rem', fontSize: '0.76rem' }}
                  onClick={() => setActiveCycleProd('icu')}
                >
                  🛏️ ICU
                </button>
                <button
                  type="button"
                  className={`btn-tab ${activeCycleProd === 'ps' ? 'active' : ''}`}
                  style={{ padding: '0.3rem 0.7rem', fontSize: '0.76rem' }}
                  onClick={() => setActiveCycleProd('ps')}
                >
                  🗺️ Pressing Sense
                </button>
              </div>
            </div>

            <div className="cycle-container">
              <svg
                className="cycle-svg"
                viewBox="0 0 340 310"
                id="cycle-svg"
                role="img"
                aria-label="แผนภาพวงจรพัฒนา 5 ขั้นตอน"
              >
                <defs>
                  <marker
                    id="arrow-mint"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                  </marker>
                </defs>
                <circle cx="170" cy="155" r="95" fill="none" stroke="#e5e7eb" strokeWidth="3" strokeDasharray="6 6" />
                <circle cx="170" cy="155" r="44" fill="#0f172a" />
                <text x="170" y="150" textAnchor="middle" fill="#2dd4bf" fontSize="12" fontWeight="700">
                  🔄 ทำซ้ำ
                </text>
                <text x="170" y="167" textAnchor="middle" fill="#ffffff" fontSize="10">
                  ตลอด 12 เดือน
                </text>
                <path d="M 196 63 A 95 95 0 0 1 255 112" fill="none" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#arrow-mint)" />
                <path d="M 260 175 A 95 95 0 0 1 225 236" fill="none" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#arrow-mint)" />
                <path d="M 178 250 A 95 95 0 0 1 118 236" fill="none" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#arrow-mint)" />
                <path d="M 85 182 A 95 95 0 0 1 85 118" fill="none" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#arrow-mint)" />
                <path d="M 110 82 A 95 95 0 0 1 144 63" fill="none" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#arrow-mint)" />

                <g id="cycle-nodes-group">
                  {cycleSteps.map((s, idx) => {
                    const { x, y } = NODE_COORDS[idx];
                    const isActive = idx === activeCycleIdx;
                    return (
                      <g
                        key={s.step}
                        className="cycle-node"
                        onClick={() => setActiveCycleIdx(idx)}
                      >
                        <circle
                          cx={x}
                          cy={y}
                          r={isActive ? 31 : 26}
                          fill={isActive ? '#0d9488' : '#ffffff'}
                          stroke={isActive ? '#0f172a' : '#0d9488'}
                          strokeWidth={isActive ? 3.5 : 2}
                        />
                        <text x={x} y={y - 1} textAnchor="middle" fontSize="16">
                          {s.emoji}
                        </text>
                        <text
                          x={x}
                          y={y + 15}
                          textAnchor="middle"
                          fill={isActive ? '#ffffff' : '#0f172a'}
                          fontSize="8.5"
                          fontWeight="700"
                        >
                          {s.short}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>

              <div className="cycle-detail-card" id="cycle-detail-card">
                <span
                  className={`badge ${activeCycleProd === 'icu' ? 'badge-dark' : 'badge-teal'}`}
                  style={{ marginBottom: '0.35rem' }}
                >
                  {activeStep.emoji} {activeCycleProd === 'icu' ? '🛏️ PetGuard ICU' : '🗺️ Pressing Sense'}
                </span>
                <h4 style={{ fontSize: '0.92rem', color: 'var(--dark-blue)', marginBottom: '0.25rem' }}>
                  {activeStep.title}
                </h4>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  {activeStep[activeCycleProd]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
