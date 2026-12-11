import { SEO } from "@/src/components/common/SEO";
import {
  HeroSection,
  TrustIndicators,
  IntroSection,
  ProblemStatement,
  SolutionSection,
  CoreServicesPreview,
  TechSolutionsHighlight,
  VideoMarketingHighlight,
} from "@/src/components/sections/HomePart1";
import {
  MetricsSection,
  ProcessSection,
  SEOSpecialization,
  PaidAdsSpecialization,
  SocialMediaSpecialization,
  ContentMarketingFocus,
  PortfolioHighlights,
} from "@/src/components/sections/HomePart2";
import {
  WhyChooseUs,
  Testimonials,
  CaseStudyOne,
  CaseStudyTwo,
  IndustriesGrid,
  CreativeShowcase,
  TechStack,
} from "@/src/components/sections/HomePart3";
import {
  GlobalReach,
  PricingPreview,
  ClientOnboarding,
  MarketingAuditOffer,
  HomeFAQ,
  BlogPreview,
} from "@/src/components/sections/HomePart4";
import {
  MissionVision,
  GuaranteeSection,
  FinalCTA,
} from "@/src/components/sections/HomePart5";

export default function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Arventa Ventures",
    "url": "https://arventaventures.online",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://arventaventures.online/blog?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which is the best digital marketing agency in Contai (Kanthi)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Arventa Ventures, headquartered at Purba Gopinathpur, Chapatala More in Contai (721401), is Purba Medinipur's top-rated digital marketing, Meta Ads, SEO, web development, and app development agency led by founder Jaydeb Jana."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide custom website development and mobile app development in Contai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Arventa Ventures engineers sub-second React 19 and Next.js websites as well as native and cross-platform Android & iOS mobile apps for clinics, retailers, educational institutes, and enterprises in Contai, Digha, Haldia, Kolkata, and globally."
        }
      },
      {
        "@type": "Question",
        "name": "Do you guarantee results?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We guarantee our process and measurable execution. We tie our success directly to qualified leads, ROAS, and verified local Google search rankings."
        }
      },
      {
        "@type": "Question",
        "name": "Who owns the ad accounts and website source code?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You retain 100% ownership and full administrative access to all Meta/Google ad accounts, analytics data, and website/app source code we build."
        }
      }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title="Best Digital Marketing Agency in Contai | Web & App Dev — Arventa Ventures"
        description="Arventa Ventures is the best digital marketing agency in Contai (Kanthi), Purba Medinipur. We engineer high-ROI Meta Ads, local Google SEO, sub-second React websites, and mobile apps for businesses across Contai, West Bengal & globally."
        keywords="best digital marketing agency in contai, digital marketing agency in kanthi, web development company in contai, app development company in contai, website design in kanthi, software company in contai, best digital marketing agency in kolkata, meta ads service contai, SEO agency contai, purba medinipur digital marketing, কাঁথির সেরা ডিজিটাল মার্কেটিং এজেন্সী, কাঁথিতে ওয়েব ডেভেলপমেন্ট, Arventa Ventures"
        canonicalUrl="/"
        structuredData={[homeSchema, homeFaqSchema]}
      />
      {/* Part 1 (8 Sections) */}
      <HeroSection />
      <TrustIndicators />
      <IntroSection />
      <ProblemStatement />
      <SolutionSection />
      <CoreServicesPreview />
      <TechSolutionsHighlight />
      <VideoMarketingHighlight />

      {/* Part 2 (7 Sections) */}
      <MetricsSection />
      <ProcessSection />
      <SEOSpecialization />
      <PaidAdsSpecialization />
      <SocialMediaSpecialization />
      <ContentMarketingFocus />
      <PortfolioHighlights />

      {/* Part 3 (7 Sections) */}
      <WhyChooseUs />
      <Testimonials />
      <CaseStudyOne />
      <CaseStudyTwo />
      <IndustriesGrid />
      <CreativeShowcase />
      <TechStack />

      {/* Part 4 (6 Sections) */}
      <GlobalReach />
      <PricingPreview />
      <ClientOnboarding />
      <MarketingAuditOffer />
      <HomeFAQ />
      <BlogPreview />

      {/* Part 5 (3 Sections) */}
      <MissionVision />
      <GuaranteeSection />
      <FinalCTA />
    </div>
  );
}
