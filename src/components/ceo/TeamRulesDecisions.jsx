import { useState } from 'react';
import { CEO_DASHBOARD_DATA } from '../../data/ceoDashboardData';

const DECISION_TABS = [
  { key: 'all', label: 'ทั้งหมด (10)' },
  { key: 'scope', label: '🎯 ขอบเขต' },
  { key: 'tech', label: '🔧 เทคนิค' },
  { key: 'team', label: '👥 ทีม' },
  { key: 'finance', label: '💰 งบ/ทุน' },
  { key: 'governance', label: '🛡️ กำกับดูแล' }
];

export function TeamRulesDecisions() {
  const [activeDecisionCat, setActiveDecisionCat] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();
  const filteredDecisions = CEO_DASHBOARD_DATA.decisions.filter((d) => {
    const catOk = activeDecisionCat === 'all' || d.category === activeDecisionCat;
    const qOk = !q || `${d.round} ${d.title} ${d.summary}`.toLowerCase().includes(q);
    return catOk && qOk;
  });

  return (
    <section className="band band-white" id="team-gov">
      <div className="band-inner">
        <div className="section-head-center">
          <span className="section-tag">👥 Team, Rules &amp; Decisions</span>
          <h2 className="section-title">ทีมงาน, กฎความปลอดภัย และสรุปมติ Round 1–10</h2>
          <p className="section-subtitle">
            รู้ทันทีว่าใครรับผิดชอบอะไร กฎเหล็กในโรงพยาบาลคืออะไร และยืนยันมติใดไปแล้วบ้าง
          </p>
        </div>

        {/* Team Grid */}
        <h3 style={{ fontSize: '1.1rem', color: 'var(--dark-blue)', marginBottom: '0.9rem' }}>
          👥 แผนผังทีมงาน (FondTech × PetThonglor)
        </h3>
        <div className="team-grid" id="team-grid" style={{ marginBottom: '2.25rem' }}>
          {CEO_DASHBOARD_DATA.teamRoles.map((r) => (
            <div className={`role-card ${r.type}`} key={r.name}>
              <div className="role-head">
                <div className="role-avatar">{r.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div className="role-org">{r.org} · {r.role}</div>
                  <div className="role-name">{r.name}</div>
                </div>
              </div>
              <div>
                <span className={`badge badge-${r.statusType}`}>{r.status}</span>
              </div>
              <div className="role-desc">{r.deliverable}</div>
            </div>
          ))}
        </div>

        {/* 5 Governance & Safety Cards */}
        <h3 style={{ fontSize: '1.1rem', color: 'var(--dark-blue)', marginBottom: '0.9rem' }}>
          🛡️ กฎเหล็กด้านความปลอดภัย การส่งมอบ และหลัง TRL 7
        </h3>
        <div className="rules-grid" id="rules-grid" style={{ marginBottom: '2.25rem' }}>
          {CEO_DASHBOARD_DATA.governanceRules.map((rule) => (
            <div className="rule-card" key={rule.title}>
              <div className="rule-emoji">{rule.emoji}</div>
              <h4>{rule.title}</h4>
              <p>{rule.desc}</p>
            </div>
          ))}
        </div>

        {/* Interview Decisions */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.08rem', color: 'var(--dark-blue)' }}>
                📝 บันทึกมติจากการสัมภาษณ์ (Round 1–10)
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                กรองตามหมวดหรือค้นหาคำสำคัญได้ทันที
              </p>
            </div>
            <div className="btn-group" id="decision-filter">
              {DECISION_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`btn-tab ${activeDecisionCat === tab.key ? 'active' : ''}`}
                  onClick={() => setActiveDecisionCat(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            id="decision-search"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 ค้นหา เช่น Stop-Loss, หมอเอม, TED Fund, พี่ปิ๊ง, Dirty Prototype..."
          />

          <div className="decision-list" id="decision-list">
            {filteredDecisions.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                ไม่พบรายการที่ตรงกับคำค้นหา
              </div>
            ) : (
              filteredDecisions.map((d) => (
                <div className="decision-card" key={d.round}>
                  <span className="badge badge-dark">{d.emoji} {d.round}</span>
                  <h4>{d.title}</h4>
                  <p>{d.summary}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Glossary */}
        <h3 style={{ fontSize: '1.1rem', color: 'var(--dark-blue)', marginBottom: '0.9rem' }}>
          📖 คำศัพท์สำคัญ (Glossary)
        </h3>
        <div className="glossary-grid" id="glossary-grid">
          {CEO_DASHBOARD_DATA.glossary.map((g) => (
            <div className="glossary-item" key={g.term}>
              <div className="glossary-term">{g.term}</div>
              <div className="glossary-def">{g.def}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
