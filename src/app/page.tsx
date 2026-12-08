import { Hero } from "@/components/home/Hero";
import { AboutIntro } from "@/components/home/AboutIntro";
import { Programmes } from "@/components/home/Programmes";
import { WhyKps } from "@/components/home/WhyKps";
import { LearningExperience } from "@/components/home/LearningExperience";
import { Facilities } from "@/components/home/Facilities";
import { Careers } from "@/components/home/Careers";
import { StudentLife } from "@/components/home/StudentLife";
import { Leadership } from "@/components/home/Leadership";
import { NewsNotices } from "@/components/home/NewsNotices";
import { Admissions } from "@/components/home/Admissions";

/**
 * Homepage composition. Section order follows the visitor's questions:
 * who is KPS → what can I study → why here → what is it like → where does it lead → how do I apply.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <Programmes />
      <WhyKps />
      <LearningExperience />
      <Facilities />
      <Careers />
      <StudentLife />
      <Leadership />
      <NewsNotices />
      <Admissions />
    </>
  );
}
