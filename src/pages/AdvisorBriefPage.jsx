import { TopDownHeroAndRoadmap } from '../components/advisor/TopDownHeroAndRoadmap';
import { MonthlyOkrsAndParts } from '../components/advisor/MonthlyOkrsAndParts';
import { CurrentTeamAndBudget } from '../components/advisor/CurrentTeamAndBudget';
import { InitialPrototypeSpec } from '../components/advisor/InitialPrototypeSpec';
import { ProfessorConcerns } from '../components/advisor/ProfessorConcerns';
import { ReadinessAndDecoder } from '../components/advisor/ReadinessAndDecoder';

export function AdvisorBriefPage({ onNavigateCeo, onOpenSlides }) {
  return (
    <main>
      {/* Top-Down 1: Big Picture Hero & 3-Year Technology Roadmap */}
      <TopDownHeroAndRoadmap onOpenSlides={onOpenSlides} onNavigateCeo={onNavigateCeo} />

      {/* Top-Down 2 & 3: Monthly OKRs & Development Parts We Want */}
      <MonthlyOkrsAndParts onNavigateCeo={onNavigateCeo} />

      {/* Top-Down 4 & 5: Current Team (with P'Ping) & Budget / Deal / Stop-Loss */}
      <CurrentTeamAndBudget onNavigateCeo={onNavigateCeo} />

      {/* Top-Down 6: Development Approach & Initial Prototype Specification */}
      <InitialPrototypeSpec />

      {/* Top-Down 7: Direct Answers to Meeting Concerns */}
      <ProfessorConcerns onNavigateCeo={onNavigateCeo} />

      {/* Supporting Appendix: Readiness Check & CEO Dashboard CTA */}
      <ReadinessAndDecoder onNavigateCeo={onNavigateCeo} onOpenSlides={onOpenSlides} />
    </main>
  );
}
