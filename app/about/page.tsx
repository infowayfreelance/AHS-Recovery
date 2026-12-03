import Link from "next/link"
import AboutHero from "@/components/AboutHero"
import AboutIntro from "@/components/AboutIntro"
import AboutValues from "@/components/AboutValues"
import AboutServices from "@/components/AboutServices"
import AboutProcess from "@/components/AboutProcess"
import AboutFAQ, { aboutFaqs } from "@/components/AboutFAQ"
import AboutCTA from "@/components/AboutCTA"
import { siteConfig } from "@/lib/site-config"
import { buildMetadata } from "@/lib/seo"

export const metadata = { ...buildMetadata({
  title: "About AHS Recovery | Vehicle Recovery in Ilford, Essex",
  description:
    "AHS Recovery is a vehicle recovery company in Ilford, Essex: local recovery within about 60 miles, plus nationwide breakdown recovery and transport.",
  path: "/about",
}), title: { absolute: "About AHS Recovery | Vehicle Recovery in Ilford, Essex" } }

export default function AboutPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
      { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.siteUrl}/about` },
    ],
  }

  const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://ahsrecovery.co.uk/about#webpage",
  "name": "About AHS Recovery",
  "url": "https://ahsrecovery.co.uk/about",
  "description": "AHS Recovery is a vehicle recovery company in Ilford, Essex: local recovery within about 60 miles, plus nationwide breakdown recovery and transport.",
  "inLanguage": "en-GB",
  "isPartOf": {
    "@id": "https://ahsrecovery.co.uk/#website"
  },
  "mainEntity": {
    "@id": "https://ahsrecovery.co.uk/#business"
  }
}

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://ahsrecovery.co.uk/about#faq",
    mainEntity: aboutFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main>
        <AboutHero />
        <AboutIntro />
        <AboutValues />
        <AboutServices />
        <AboutProcess />
        <section className="px-6 md:px-20 lg:px-40 py-24 bg-white"><div className="max-w-[1280px] mx-auto"><div className="max-w-3xl mx-auto space-y-4"><h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">Recovery Guides From AHS Recovery</h2><p className="text-slate-600 leading-relaxed">Our <Link href="/blog" className="text-primary font-medium hover:underline">blog</Link> answers the questions drivers ask us most. Start with <Link href="/blog/what-to-do-if-your-car-breaks-down-on-a-motorway" className="text-primary font-medium hover:underline">what to do if your car breaks down on a motorway</Link>, <Link href="/blog/12v-vs-24v-jump-start" className="text-primary font-medium hover:underline">12V vs 24V jump starts</Link>, <Link href="/blog/rtc-recovery-vs-accident-recovery" className="text-primary font-medium hover:underline">RTC recovery vs accident recovery</Link> and <Link href="/blog/car-stuck-in-mud-or-a-ditch" className="text-primary font-medium hover:underline">car stuck in mud or a ditch</Link>.</p></div></div></section>
        <AboutFAQ />
        <AboutCTA />
      </main>
    </>
  )
}
