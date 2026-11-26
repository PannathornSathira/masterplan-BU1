import { useEffect, useState } from 'react';
import { TopNavbar } from './components/TopNavbar';
import { Footer } from './components/Footer';
import { AdvisorBriefPage } from './pages/AdvisorBriefPage';
import { CeoDashboardPage } from './pages/CeoDashboardPage';
import { SlideDeckOverlay } from './components/advisor/SlideDeckOverlay';

const CEO_SECTION_IDS = new Set([
  'overview',
  'timeline',
  'trl-cycle',
  'architecture',
  'budget',
  'team-gov'
]);

function resolveInitialPage() {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'ceo' || hash.startsWith('ceo/') || CEO_SECTION_IDS.has(hash)) {
    return 'ceo';
  }
  return 'advisor';
}

export function App() {
  const [activePage, setActivePage] = useState(resolveInitialPage);
  const [slidesOpen, setSlidesOpen] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash === 'ceo' || hash.startsWith('ceo/') || CEO_SECTION_IDS.has(hash)) {
        setActivePage('ceo');
      } else {
        setActivePage('advisor');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const scrollToTarget = (sectionId) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  };

  const navigatePage = (page, sectionId = '') => {
    setActivePage(page);
    const nextHash = page === 'ceo'
      ? (sectionId ? `#${sectionId}` : '#ceo')
      : (sectionId ? `#${sectionId}` : '#advisor');
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    scrollToTarget(sectionId);
  };

  return (
    <>
      <TopNavbar
        activePage={activePage}
        onNavigatePage={(page) => navigatePage(page)}
        onOpenSlides={() => setSlidesOpen(true)}
      />

      {activePage === 'advisor' ? (
        <AdvisorBriefPage
          onNavigateCeo={(sectionId) => navigatePage('ceo', sectionId)}
          onOpenSlides={() => setSlidesOpen(true)}
        />
      ) : (
        <CeoDashboardPage onNavigateAdvisor={() => navigatePage('advisor')} />
      )}

      <Footer
        activePage={activePage}
        onNavigatePage={(page) => navigatePage(page)}
      />

      <SlideDeckOverlay
        isOpen={slidesOpen}
        onClose={() => setSlidesOpen(false)}
        onNavigateCeo={(sectionId) => navigatePage('ceo', sectionId)}
      />
    </>
  );
}
export default App;
