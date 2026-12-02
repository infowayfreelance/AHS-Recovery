import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Clock, ChevronDown } from "lucide-react"
import { blogPosts } from "@/lib/blog-posts"
import { siteConfig } from "@/lib/site-config"
import { buildMetadata } from "@/lib/seo"

export const metadata = { ...buildMetadata({
  title: "Breakdown, Recovery & Transport Guides | AHS Recovery Blog",
  description:
    "Breakdown, recovery and vehicle transport guides from AHS Recovery, Ilford: motorway safety, no breakdown cover, winch-outs, SORN cars and plant moves.",
  path: "/blog",
}), title: { absolute: "Breakdown, Recovery & Transport Guides | AHS Recovery Blog" } }

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export default function BlogPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.siteUrl}/blog` },
    ],
  }

  const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://ahsrecovery.co.uk/blog#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "I've broken down right now. Where should I start?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Get yourself and any passengers away from the traffic first; the Highway Code breakdown rules (275 to 287) explain what to do, and call 999 if anyone is hurt or in danger. Then call AHS Recovery on 07883 546955. Read the guides once you are safe."
      }
    },
    {
      "@type": "Question",
      "name": "I don't have breakdown cover. Can I still get help?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can call a recovery operator directly, without cover. Our guide Broken Down With No Breakdown Cover? explains the steps and the details to have ready, or call 07883 546955."
      }
    },
    {
      "@type": "Question",
      "name": "Can you move a car that doesn't run, or has no MOT or tax?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We can discuss it. Our guides to moving a non-running vehicle and moving a SORN, untaxed or no-MOT car explain the checks and paperwork. Call 07883 546955 with the vehicle details and both addresses."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between RTC, accident and specialist recovery?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "They describe different situations after a collision. Our side-by-side comparison explains each one and what the operator will ask you, so you can describe your situation clearly when you call."
      }
    },
    {
      "@type": "Question",
      "name": "Which areas does AHS Recovery cover?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ilford, Essex and surrounding areas within approximately 60 miles. Call 07883 546955 to check your journey."
      }
    },
    {
      "@type": "Question",
      "name": "Are these guides legal or insurance advice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. They are practical guidance written by the AHS Recovery team. For rules, follow the official source, such as the Highway Code or GOV.UK, and check cover questions with your insurer or breakdown provider."
      }
    }
  ]
}
  const collectionSchema = {
    ...{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://ahsrecovery.co.uk/blog#page",
  "url": "https://ahsrecovery.co.uk/blog",
  "name": "Breakdown & Recovery Advice",
  "description": "Breakdown, recovery and vehicle transport guides from AHS Recovery, Ilford: motorway safety, no breakdown cover, winch-outs, SORN cars and plant moves.",
  "inLanguage": "en-GB",
  "isPartOf": {
    "@id": "https://ahsrecovery.co.uk/#website"
  },
  "publisher": {
    "@id": "https://ahsrecovery.co.uk/#business"
  }
},
    mainEntity: {
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: blogPosts.length,
      itemListElement: blogPosts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteConfig.siteUrl}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative w-full overflow-hidden border-b border-white/5 bg-background-dark py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="max-w-3xl">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">AHS Recovery Blog</span>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.1] tracking-tight mt-4 mb-6">
              Breakdown &amp; Recovery Advice
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Practical guidance on motorway safety, breakdown recovery and vehicle transportation, written by the
              team at AHS Recovery. For urgent help right now, call{" "}
              <a href={`tel:${siteConfig.phoneTel}`} className="text-primary font-medium hover:underline">
                {siteConfig.phoneDisplay}
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="text-primary font-medium hover:underline">
                contact page
              </Link>
              .
            </p>
            <p className="text-slate-300 text-lg leading-relaxed">If you&apos;ve broken down on a live road, get yourself and any passengers away from the traffic first; the <Link href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" className="text-primary font-medium hover:underline" target="_blank" rel="noopener">Highway Code breakdown rules (275 to 287)</Link> explain what to do. Call 999 if anyone is hurt or in danger, then call 07883 546955.</p>
          </div>
        </div>
      </section>

<section className="bg-white py-20 md:py-28"><div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto"><div className="max-w-3xl mx-auto space-y-4"><h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">Start Here: Find the Guide for Your Situation</h2><ul className="space-y-4 text-slate-600 leading-relaxed"><li><strong>Broken down now:</strong> <Link href="/blog/what-to-do-if-your-car-breaks-down-on-a-motorway" className="text-primary font-medium hover:underline">What to Do If Your Car Breaks Down on a Motorway</Link> · <Link href="/blog/broken-down-no-breakdown-cover" className="text-primary font-medium hover:underline">Broken Down With No Breakdown Cover?</Link> · <Link href="/blog/12v-vs-24v-jump-start" className="text-primary font-medium hover:underline">12V vs 24V Jump Starts</Link></li><li><strong>Stuck off the road:</strong> <Link href="/blog/car-stuck-in-mud-or-a-ditch" className="text-primary font-medium hover:underline">Car Stuck in Mud or a Ditch?</Link> · <Link href="/blog/off-road-and-field-recovery-for-4x4s" className="text-primary font-medium hover:underline">Off-Road and Field Recovery for 4x4s</Link></li><li><strong>After a collision:</strong> <Link href="/blog/rtc-recovery-vs-accident-recovery" className="text-primary font-medium hover:underline">RTC Recovery, Accident Recovery or Specialist Recovery?</Link></li><li><strong>Planning a move:</strong> <Link href="/blog/moving-a-non-running-vehicle-uk" className="text-primary font-medium hover:underline">Moving a Non-Running Vehicle</Link> · <Link href="/blog/moving-a-sorn-untaxed-or-no-mot-car" className="text-primary font-medium hover:underline">Moving a SORN, Untaxed or No-MOT Car</Link> · <Link href="/blog/collecting-a-car-from-an-auction-or-dealer" className="text-primary font-medium hover:underline">Collecting a Car From an Auction or Dealer</Link> · <Link href="/blog/mini-digger-transport-guide" className="text-primary font-medium hover:underline">Transporting a Mini Digger or Excavator</Link></li></ul></div></div></section>
      {/* Post grid */}
      <section className="bg-white py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden ring-1 ring-slate-100"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <Image
                    src={post.heroImage}
                    alt={post.heroImageAlt}
                    fill
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-col flex-1 p-6 md:p-7 space-y-3">
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <time dateTime={post.publishedDate}>{formatDate(post.publishedDate)}</time>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 leading-snug">{post.title}</h2>
                  <p className="text-slate-500 text-sm leading-relaxed flex-1">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-primary text-sm font-bold group-hover:gap-3 transition-all pt-1">
                    Read the Guide <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

<section className="bg-white py-20 md:py-28"><div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto"><div className="max-w-3xl mx-auto space-y-4"><h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">Need Help Rather Than a Guide?</h2><p className="text-slate-600 leading-relaxed">Call or WhatsApp <strong>07883 546955</strong>, or go straight to the service:</p><ul className="space-y-4 text-slate-600 leading-relaxed"><li><Link href="/services/breakdown-assistance" className="text-primary font-medium hover:underline">Breakdown assistance</Link> · <Link href="/services/roadside-assistance" className="text-primary font-medium hover:underline">Roadside assistance</Link> · <Link href="/services/jump-starts" className="text-primary font-medium hover:underline">Jump starts</Link></li><li><Link href="/services/towing" className="text-primary font-medium hover:underline">Towing</Link> · <Link href="/services/vehicle-recovery" className="text-primary font-medium hover:underline">Vehicle recovery</Link> · <Link href="/services/motorway-breakdown-recovery" className="text-primary font-medium hover:underline">Motorway breakdown recovery</Link></li><li><Link href="/services/accident-recovery" className="text-primary font-medium hover:underline">Accident recovery</Link> · <Link href="/services/rtc-recovery" className="text-primary font-medium hover:underline">RTC recovery</Link> · <Link href="/services/specialist-accident-recovery" className="text-primary font-medium hover:underline">Specialist accident recovery</Link></li><li><Link href="/services/winch-out-recovery" className="text-primary font-medium hover:underline">Winch-out recovery</Link> · <Link href="/services/4x4-off-road-recovery" className="text-primary font-medium hover:underline">4x4 off-road recovery</Link></li><li><Link href="/services/vehicle-transportation-delivery" className="text-primary font-medium hover:underline">Vehicle transportation and delivery</Link> · <Link href="/services/plant-haulage" className="text-primary font-medium hover:underline">Plant haulage</Link></li></ul></div></div></section>
<section className="bg-white py-20 md:py-28"><div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto"><div className="max-w-3xl mx-auto space-y-4"><h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">About These Guides</h2><p className="text-slate-600 leading-relaxed">These guides are written by the AHS Recovery team from the jobs we are asked about most: breakdowns on fast roads, cars stuck off the road, collisions and planned vehicle moves. They are practical guidance, not legal or insurance advice. For road rules, follow the <Link href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" className="text-primary font-medium hover:underline" target="_blank" rel="noopener">Highway Code</Link>; for cover, check with your insurer or breakdown provider. We cover Ilford, Essex and surrounding areas within approximately 60 miles.</p></div></div></section>
<section id="faq" className="bg-white py-24"><div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto"><h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">Breakdown &amp; Recovery Questions</h2><div className="max-w-3xl mx-auto space-y-3"><details className="group rounded-2xl border border-slate-200 bg-slate-50 open:border-primary/40 open:bg-primary/5"><summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 font-bold text-slate-900 text-base md:text-lg">I&apos;ve broken down right now. Where should I start?<ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" /></summary><p className="text-slate-600 text-sm md:text-base leading-relaxed px-5 md:px-6 pb-4 md:pb-5">Get yourself and any passengers away from the traffic first; the <Link href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" className="text-primary font-medium hover:underline" target="_blank" rel="noopener">Highway Code breakdown rules (275 to 287)</Link> explain what to do, and call 999 if anyone is hurt or in danger. Then call AHS Recovery on 07883 546955. Read the guides once you are safe.</p></details>
<details className="group rounded-2xl border border-slate-200 bg-slate-50 open:border-primary/40 open:bg-primary/5"><summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 font-bold text-slate-900 text-base md:text-lg">I don&apos;t have breakdown cover. Can I still get help?<ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" /></summary><p className="text-slate-600 text-sm md:text-base leading-relaxed px-5 md:px-6 pb-4 md:pb-5">Yes. You can call a recovery operator directly, without cover. Our guide <Link href="/blog/broken-down-no-breakdown-cover" className="text-primary font-medium hover:underline">Broken Down With No Breakdown Cover?</Link> explains the steps and the details to have ready, or call 07883 546955.</p></details>
<details className="group rounded-2xl border border-slate-200 bg-slate-50 open:border-primary/40 open:bg-primary/5"><summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 font-bold text-slate-900 text-base md:text-lg">Can you move a car that doesn&apos;t run, or has no MOT or tax?<ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" /></summary><p className="text-slate-600 text-sm md:text-base leading-relaxed px-5 md:px-6 pb-4 md:pb-5">We can discuss it. Our guides to <Link href="/blog/moving-a-non-running-vehicle-uk" className="text-primary font-medium hover:underline">moving a non-running vehicle</Link> and <Link href="/blog/moving-a-sorn-untaxed-or-no-mot-car" className="text-primary font-medium hover:underline">moving a SORN, untaxed or no-MOT car</Link> explain the checks and paperwork. Call 07883 546955 with the vehicle details and both addresses.</p></details>
<details className="group rounded-2xl border border-slate-200 bg-slate-50 open:border-primary/40 open:bg-primary/5"><summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 font-bold text-slate-900 text-base md:text-lg">What is the difference between RTC, accident and specialist recovery?<ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" /></summary><p className="text-slate-600 text-sm md:text-base leading-relaxed px-5 md:px-6 pb-4 md:pb-5">They describe different situations after a collision. Our <Link href="/blog/rtc-recovery-vs-accident-recovery" className="text-primary font-medium hover:underline">side-by-side comparison</Link> explains each one and what the operator will ask you, so you can describe your situation clearly when you call.</p></details>
<details className="group rounded-2xl border border-slate-200 bg-slate-50 open:border-primary/40 open:bg-primary/5"><summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 font-bold text-slate-900 text-base md:text-lg">Which areas does AHS Recovery cover?<ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" /></summary><p className="text-slate-600 text-sm md:text-base leading-relaxed px-5 md:px-6 pb-4 md:pb-5">Ilford, Essex and surrounding areas within approximately 60 miles. Call 07883 546955 to check your journey.</p></details>
<details className="group rounded-2xl border border-slate-200 bg-slate-50 open:border-primary/40 open:bg-primary/5"><summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 font-bold text-slate-900 text-base md:text-lg">Are these guides legal or insurance advice?<ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" /></summary><p className="text-slate-600 text-sm md:text-base leading-relaxed px-5 md:px-6 pb-4 md:pb-5">No. They are practical guidance written by the AHS Recovery team. For rules, follow the official source, such as the Highway Code or GOV.UK, and check cover questions with your insurer or breakdown provider.</p></details>
</div></div></section>
      {/* CTA */}
      <section className="bg-navy-accent py-20 md:py-28 text-center px-6">
        <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">Need Help Now?</span>
        <h2 className="text-white text-3xl md:text-5xl font-black mt-4 mb-5">
          Broken Down? We Can Help Right Away
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          AHS Recovery provides breakdown assistance, vehicle recovery and transportation. Call our team
          or send your request through WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="flex items-center justify-center gap-3 bg-primary text-background-dark px-8 py-4 rounded-lg font-black text-lg hover:scale-[1.02] transition-transform w-full sm:w-auto"
          >
            Call Now: {siteConfig.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-lg font-bold text-lg transition-colors w-full sm:w-auto"
          >
            Request Recovery
          </Link>
        </div>
      </section>
    </main>
  )
}
