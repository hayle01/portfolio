import { Hero } from "@/components/public/hero";
import { ProfileSection } from "@/components/public/profile-section";
import { CurrentRoleSection } from "@/components/public/current-role-section";
import { ExperienceTimeline } from "@/components/public/experience-timeline";
import { AccaJourney } from "@/components/public/acca-journey";
import { EducationSection } from "@/components/public/education-section";
import { RecommendationsSection } from "@/components/public/recommendations-section";
import { InsightsIndex } from "@/components/public/insights-index";
import { ContactSection } from "@/components/public/contact-section";
import { getProfile } from "@/features/profile";
import { listPublishedExperiences } from "@/features/experience";
import { listPublishedEducation } from "@/features/education";
import { listPublishedCertificates } from "@/features/certificates";
import { listPublishedAccaExams, getCurrentAccaExam } from "@/features/acca";
import { listPublishedRecommendations } from "@/features/recommendations";
import { listPublishedPosts } from "@/features/insights";
import { safeFetch } from "@/lib/utils/safe-fetch";
import { Reveal } from "@/components/motion/reveal";

export default async function Home() {
  const [profile, experiences, education, certificates, accaExams, currentAcca, recommendations, posts] =
    await Promise.all([
      safeFetch(getProfile, null),
      safeFetch(listPublishedExperiences, []),
      safeFetch(listPublishedEducation, []),
      safeFetch(listPublishedCertificates, []),
      safeFetch(listPublishedAccaExams, []),
      safeFetch(getCurrentAccaExam, null),
      safeFetch(listPublishedRecommendations, []),
      safeFetch(listPublishedPosts, []),
    ]);

  const currentRole = experiences.find((experience) => experience.isCurrent) ?? null;

  return (
    <>
      <Hero currentAccaTitle={currentAcca?.title} />
      <Reveal>
        <ProfileSection profile={profile} />
      </Reveal>
      <CurrentRoleSection role={currentRole} />
      <Reveal>
        <ExperienceTimeline experiences={experiences} />
      </Reveal>
      <Reveal>
        <AccaJourney exams={accaExams} current={currentAcca} />
      </Reveal>
      <Reveal>
        <EducationSection education={education} certificates={certificates} />
      </Reveal>
      <Reveal>
        <RecommendationsSection recommendations={recommendations} />
      </Reveal>
      <Reveal>
        <InsightsIndex posts={posts.slice(0, 5)} />
      </Reveal>
      <Reveal>
        <ContactSection />
      </Reveal>
    </>
  );
}
