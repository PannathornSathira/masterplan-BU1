import { TopDownHeroAndRoadmap } from '../components/advisor/TopDownHeroAndRoadmap';
import { MonthlyOkrsAndParts } from '../components/advisor/MonthlyOkrsAndParts';
import { CurrentTeamAndBudget } from '../components/advisor/CurrentTeamAndBudget';
import { ProfessorConcerns } from '../components/advisor/ProfessorConcerns';
import { ReadinessAndDecoder } from '../components/advisor/ReadinessAndDecoder';

export function AdvisorBriefPage({ onNavigateCeo, onOpenSlides }) {
  return (
    <main>
      {/* Top-Down 1: Big Picture Hero & 3-Year Technology Roadmap */}
      <TopDownHeroAndRoadmap onOpenSlides={onOpenSlides} onNavigateCeo={onNavigateCeo} />

      {/* Top-Down 2 & 3: Monthly OKRs & Development Parts We Want */}
      <MonthlyOkrsAndParts onNavigateCeo={onNavigateCeo} />

      {/* Top-Down 4 & 5: Current Team (with P'Ping) & Budget / Deal / Cut-Loss */}
      <CurrentTeamAndBudget onNavigateCeo={onNavigateCeo} />

      {/* Top-Down 6: Direct Answers to Professors' Concerns */}
      <ProfessorConcerns onNavigateCeo={onNavigateCeo} />

      {/* Supporting Appendix: Readiness Check, Jargon Decoder & CEO Dashboard CTA */}
      <ReadinessAndDecoder onNavigateCeo={onNavigateCeo} onOpenSlides={onOpenSlides} />
    </main>
  );
}
