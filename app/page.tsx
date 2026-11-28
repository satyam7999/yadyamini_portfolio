import { Hero } from "@/components/Hero";
import { KpiMarquee } from "@/components/KpiMarquee";
import { OperationsBento } from "@/components/OperationsBento";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SkillsCerts } from "@/components/SkillsCerts";
import { AboutEducation } from "@/components/AboutEducation";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <main id="top" className="min-h-screen w-full overflow-x-clip">
      <Hero />
      <KpiMarquee />
      <OperationsBento />
      <ExperienceTimeline />
      <SkillsCerts />
      <AboutEducation />
      <ContactFooter />
    </main>
  );
}
