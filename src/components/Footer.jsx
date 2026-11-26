export function Footer({ activePage, onNavigatePage }) {
  return (
    <footer className="footer">
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.65rem', alignItems: 'center' }}>
        <div>
          <strong>FondTech Innovation × PetThonglor</strong> ·{' '}
          {activePage === 'advisor'
            ? 'หน้าสรุปตอบข้อกังวลสำหรับอาจารย์ที่ปรึกษา'
            : 'CEO Dashboard แผนแม่บทฉบับใช้งานภายใน'}{' '}
          · 26 พฤศจิกายน 2026
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            type="button"
            className="sim-preset-btn"
            onClick={() => onNavigatePage(activePage === 'advisor' ? 'ceo' : 'advisor')}
          >
            {activePage === 'advisor'
              ? '🧭 เปิดหน้า CEO Dashboard (รายละเอียดแผนฉบับเต็ม)'
              : '🎓 กลับไปหน้าสรุปสำหรับอาจารย์ที่ปรึกษา'}
          </button>
        </div>
      </div>
    </footer>
  );
}
