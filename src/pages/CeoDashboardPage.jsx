import { HeroOverview } from '../components/ceo/HeroOverview';
import { PreBuildBlockers } from '../components/ceo/PreBuildBlockers';
import { MilestoneTimeline } from '../components/ceo/MilestoneTimeline';
import { TrlAndCycleSection } from '../components/ceo/TrlAndCycleSection';
import { ArchitectureAndTracks } from '../components/ceo/ArchitectureAndTracks';
import { BudgetAndSimulator } from '../components/ceo/BudgetAndSimulator';
import { TeamRulesDecisions } from '../components/ceo/TeamRulesDecisions';

export function CeoDashboardPage({ onNavigateAdvisor }) {
  return (
    <main>
      <HeroOverview onNavigateAdvisor={onNavigateAdvisor} />
      <PreBuildBlockers />
      <MilestoneTimeline />
      <TrlAndCycleSection />
      <ArchitectureAndTracks />
      <BudgetAndSimulator />
      <TeamRulesDecisions />
    </main>
  );
}
