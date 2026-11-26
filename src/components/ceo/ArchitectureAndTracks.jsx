import { useState } from 'react';
import { CEO_DASHBOARD_DATA } from '../../data/ceoDashboardData';

export function ArchitectureAndTracks() {
  const [activeArchKey, setActiveArchKey] = useState('hw');
  const activeArch = CEO_DASHBOARD_DATA.archNodes[activeArchKey];

  return (
    <section className="band band-white" id="architecture">
      <div className="band-inner">
        <div className="section-head-center">
          <span className="section-tag">🧩 Architecture &amp; Product Tracks</span>
          <h2 className="section-title">ระบบทำงานอย่างไร &amp; เทียบ 2 ผลิตภัณฑ์แบบอ่านง่าย</h2>
          <p className="section-subtitle">
            คลิกแต่ละกล่องบนแผนภาพเพื่อดูรายละเอียด และเทียบขอบเขตของ PetGuard ICU กับ Pressing Sense ด้านล่าง
          </p>
        </div>

        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.05rem', color: 'var(--dark-blue)', marginBottom: '0.6rem' }}>
            📡 แผนภาพการไหลของข้อมูลจากเตียงผู้ป่วย → การตัดสินใจคลินิก
          </h3>
          <div className="arch-svg-wrap">
            <svg className="arch-svg" viewBox="0 0 960 215" role="img" aria-label="แผนภาพสถาปัตยกรรมระบบ FondTech">
              <defs>
                <marker id="arch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                </marker>
              </defs>
              <line x1="215" y1="108" x2="255" y2="108" stroke="#0d9488" strokeWidth="3" markerEnd="url(#arch-arrow)" />
              <line x1="465" y1="108" x2="505" y2="108" stroke="#0d9488" strokeWidth="3" markerEnd="url(#arch-arrow)" />
              <line x1="715" y1="108" x2="755" y2="108" stroke="#0d9488" strokeWidth="3" markerEnd="url(#arch-arrow)" />

              <g className="arch-node" onClick={() => setActiveArchKey('hw')}>
                <rect
                  x="15"
                  y="20"
                  width="200"
                  height="175"
                  rx="14"
                  fill="#0f172a"
                  stroke={activeArchKey === 'hw' ? '#2dd4bf' : '#0d9488'}
                  strokeWidth={activeArchKey === 'hw' ? 3.5 : 2}
                />
                <text x="115" y="54" textAnchor="middle" fontSize="24">🔧</text>
                <text x="115" y="80" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">1. ฮาร์ดแวร์ &amp; เซนเซอร์</text>
                <text x="115" y="104" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">แผ่นวัด · ตัวอ่าน · กล้องอ้างอิง</text>
                <text x="115" y="124" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">เช็กผ้าปู กรง แนวสายไฟ</text>
                <rect x="40" y="152" width="150" height="24" rx="12" fill="rgba(45,212,191,0.2)" />
                <text x="115" y="168" textAnchor="middle" fill="#2dd4bf" fontSize="11" fontWeight="700">พี่ปิ๊ง (P’Ping)</text>
              </g>

              <g className="arch-node" onClick={() => setActiveArchKey('sw')}>
                <rect
                  x="265"
                  y="20"
                  width="200"
                  height="175"
                  rx="14"
                  fill="#ffffff"
                  stroke={activeArchKey === 'sw' ? '#0d9488' : '#0f172a'}
                  strokeWidth={activeArchKey === 'sw' ? 3.5 : 2}
                />
                <text x="365" y="54" textAnchor="middle" fontSize="24">💻</text>
                <text x="365" y="80" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="700">2. ซอฟต์แวร์กลาง</text>
                <text x="365" y="104" textAnchor="middle" fill="#4b5563" fontSize="11.5">ลงเวลา · บันทึก · Replay</text>
                <text x="365" y="124" textAnchor="middle" fill="#4b5563" fontSize="11.5">จับสายหลุดเป็น Gap</text>
                <rect x="290" y="152" width="150" height="24" rx="12" fill="#f0fdfa" />
                <text x="365" y="168" textAnchor="middle" fill="#0d9488" fontSize="11" fontWeight="700">Software A (100k)</text>
              </g>

              <g className="arch-node" onClick={() => setActiveArchKey('ai')}>
                <rect
                  x="515"
                  y="20"
                  width="200"
                  height="175"
                  rx="14"
                  fill="#f0fdfa"
                  stroke={activeArchKey === 'ai' ? '#0f172a' : '#0d9488'}
                  strokeWidth={activeArchKey === 'ai' ? 3.5 : 2}
                />
                <text x="615" y="54" textAnchor="middle" fontSize="24">🤖</text>
                <text x="615" y="80" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="700">3. ข้อมูล &amp; AI</text>
                <text x="615" y="104" textAnchor="middle" fill="#374151" fontSize="11.5">ติดฉลาก · เทียบอ้างอิง</text>
                <text x="615" y="124" textAnchor="middle" fill="#374151" fontSize="11.5">Missed / False / Usable</text>
                <rect x="540" y="152" width="150" height="24" rx="12" fill="#ccfbf1" />
                <text x="615" y="168" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">AI B (เปิดรับ)</text>
              </g>

              <g className="arch-node" onClick={() => setActiveArchKey('clinical')}>
                <rect
                  x="765"
                  y="20"
                  width="180"
                  height="175"
                  rx="14"
                  fill="#0d9488"
                  stroke={activeArchKey === 'clinical' ? '#2dd4bf' : '#0f172a'}
                  strokeWidth={activeArchKey === 'clinical' ? 3.5 : 2}
                />
                <text x="855" y="54" textAnchor="middle" fontSize="24">🏥</text>
                <text x="855" y="80" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">4. ตัดสินใจคลินิก</text>
                <text x="855" y="104" textAnchor="middle" fill="#f0fdfa" fontSize="11.5">ICU: ส่งเวร 1 เตียง</text>
                <text x="855" y="124" textAnchor="middle" fill="#f0fdfa" fontSize="11.5">PS: เช็กหลังพลิกตัว</text>
                <rect x="780" y="152" width="150" height="24" rx="12" fill="rgba(15,23,42,0.3)" />
                <text x="855" y="168" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">หมอเอม &amp; หมอแอร์รี่</text>
              </g>
            </svg>
          </div>

          <div className="arch-detail" id="arch-detail">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <h4 style={{ fontSize: '0.98rem', color: 'var(--dark-blue)' }}>
                {activeArch.emoji} {activeArch.title}
              </h4>
              <span className="badge badge-dark">{activeArch.owner}</span>
            </div>
            <ul style={{ paddingLeft: '1.15rem', fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              {activeArch.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Visual Side-by-Side Track Cards */}
        <div className="compare-cards-grid">
          <div className="compare-track-card icu">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--dark-blue)' }}>🛏️ PetGuard ICU</h3>
              <span className="badge badge-dark">🥇 Priority 1 · เป้า TRL 7</span>
            </div>
            <div className="track-rows" id="icu-track-rows">
              {CEO_DASHBOARD_DATA.trackCards.icu.map((r) => (
                <div className="track-row" key={r.label}>
                  <span className="track-row-icon">{r.icon}</span>
                  <div>
                    <div className="track-row-label">{r.label}</div>
                    <div className="track-row-val">{r.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="compare-track-card ps">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--dark-blue)' }}>🗺️ Pressing Sense</h3>
              <span className="badge badge-teal">🥈 Feasibility → Optional TRL 7</span>
            </div>
            <div className="track-rows" id="ps-track-rows">
              {CEO_DASHBOARD_DATA.trackCards.ps.map((r) => (
                <div className="track-row" key={r.label}>
                  <span className="track-row-icon">{r.icon}</span>
                  <div>
                    <div className="track-row-label">{r.label}</div>
                    <div className="track-row-val">{r.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
