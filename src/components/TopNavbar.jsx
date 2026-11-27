export function TopNavbar({ activePage, onNavigatePage, onOpenSlides }) {
  const advisorAnchors = [
    { href: '#advisor-roadmap', label: '1. 🗺️ Roadmap 3 ปี' },
    { href: '#advisor-okr', label: '2. 🎯 OKR รายเดือน' },
    { href: '#advisor-parts', label: '3. 🧩 ส่วนงานพัฒนา' },
    { href: '#advisor-team', label: '4. 👥 ทีม & พี่ปิ๊ง' },
    { href: '#advisor-budget', label: '5. 💰 งบ & Stop-Loss' },
    { href: '#advisor-prototype-spec', label: '6. 🛠️ สเปกต้นแบบแรก' },
    { href: '#advisor-concerns', label: '7. ❓ ตอบข้อกังวล' }
  ];

  const ceoAnchors = [
    { href: '#overview', label: '🏠 ภาพรวม' },
    { href: '#timeline', label: '🗓️ ไทม์ไลน์' },
    { href: '#trl-cycle', label: '📈 TRL & วงจร' },
    { href: '#architecture', label: '🧩 ระบบ & 2 สินค้า' },
    { href: '#budget', label: '💰 งบ & Stop-Loss' },
    { href: '#team-gov', label: '👥 ทีม & กฎ' }
  ];

  const anchors = activePage === 'advisor' ? advisorAnchors : ceoAnchors;

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigatePage('advisor')}
        >
          <div className="brand-mark">FT</div>
          <div>
            <div className="brand-title">FondTech × PetThonglor</div>
            <div className="brand-sub">
              {activePage === 'advisor'
                ? 'สรุปสำหรับอาจารย์ที่ปรึกษา · 26 พ.ย. 2026'
                : 'CEO Dashboard · แผนแม่บทฉบับเต็ม'}
            </div>
          </div>
        </button>

        <div className="page-switcher" role="tablist" aria-label="สลับหน้าเว็บไซต์">
          <button
            type="button"
            role="tab"
            aria-selected={activePage === 'advisor'}
            className={`page-switch-btn ${activePage === 'advisor' ? 'active teal-active' : ''}`}
            onClick={() => onNavigatePage('advisor')}
          >
            🎓 สรุปสำหรับอาจารย์
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activePage === 'ceo'}
            className={`page-switch-btn ${activePage === 'ceo' ? 'active' : ''}`}
            onClick={() => onNavigatePage('ceo')}
          >
            🧭 CEO Dashboard
          </button>
        </div>

        <div className="topbar-actions">
          {activePage === 'advisor' ? (
            <button
              type="button"
              className="btn-slide-trigger"
              onClick={onOpenSlides}
            >
              🎬 โหมดสไลด์พรีเซนต์ (9 หน้า)
            </button>
          ) : (
            <div className="internal-badge">
              <span className="dot" />
              🔒 CEO Dashboard · ฉบับภายใน
            </div>
          )}
        </div>
      </div>

      <div className="topbar-subbar">
        <div className="topbar-subbar-inner">
          <nav className="nav-links" aria-label="เมนูนำทางในหน้า">
            {anchors.map((a) => (
              <a key={a.href} href={a.href}>
                {a.label}
              </a>
            ))}
          </nav>
          {activePage === 'advisor' ? (
            <button
              type="button"
              className="deep-link-btn"
              onClick={() => onNavigatePage('ceo')}
            >
              🧭 ดูรายละเอียดเต็มใน CEO Dashboard →
            </button>
          ) : (
            <button
              type="button"
              className="deep-link-btn"
              onClick={() => onNavigatePage('advisor')}
            >
              ← กลับหน้าสรุปสำหรับอาจารย์
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
