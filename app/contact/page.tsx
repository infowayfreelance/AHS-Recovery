import Image from "next/image"
import Link from "next/link"
import ContactHero from "@/components/ContactHero"
import ContactInfo from "@/components/ContactInfo"
import ContactRecoveryForm from "@/components/ContactRecoveryForm"
import ContactServiceArea from "@/components/ContactServiceArea"
import ContactFAQ, { faqs } from "@/components/ContactFAQ"
import { siteConfig } from "@/lib/site-config"
import { buildMetadata } from "@/lib/seo"

export const metadata = { ...buildMetadata({
  title: "Contact AHS Recovery | Car & Van Recovery Ilford",
  description:
    "Need car or van recovery in Ilford or across Essex? Call or WhatsApp AHS Recovery on 07883 546955 with your location, vehicle and destination.",
  path: "/contact",
  ogDescription:
    "Need car or van recovery in Ilford or across Essex? Call or WhatsApp AHS Recovery on 07883 546955 with your location, vehicle and destination.",
  ogImage: {
    url: `${siteConfig.siteUrl}/images/contact-og-image.jpg`,
    width: 1200,
    height: 630,
    alt: "AHS Recovery tow truck transporting a vehicle in the UK",
  },
}), title: { absolute: "Contact AHS Recovery | Car & Van Recovery Ilford" } }

export default function ContactPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.siteUrl}/contact` },
    ],
  }

  const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://ahsrecovery.co.uk/contact#webpage",
  "name": "Contact AHS Recovery",
  "url": "https://ahsrecovery.co.uk/contact",
  "inLanguage": "en-GB",
  "description": "Contact AHS Recovery in Ilford, Essex for car and van recovery, breakdown assistance, accident recovery and vehicle transportation. Call or WhatsApp 07883 546955.",
  "isPartOf": {
    "@id": "https://ahsrecovery.co.uk/#website"
  },
  "about": {
    "@id": "https://ahsrecovery.co.uk/#business"
  },
  "mainEntity": {
    "@id": "https://ahsrecovery.co.uk/#business"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "+447883546955",
      "areaServed": "GB",
      "availableLanguage": "en-GB"
    }
  ]
}

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://ahsrecovery.co.uk/contact#faq",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ContactHero />
      <section className="bg-white py-10"><div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto"><div className="max-w-3xl mx-auto space-y-4"><h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 mb-6 leading-tight">Are You Somewhere Safe?</h2><p className="text-slate-600 leading-relaxed">If you&apos;ve broken down or had a collision, get yourself and any passengers away from the traffic before you call. On a motorway or a busy road, follow the <Link href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" className="text-primary font-medium hover:underline" target="_blank" rel="noopener">Highway Code breakdown rules (275 to 287)</Link>. If anyone is hurt, or the vehicle is causing a danger on the road, call 999 first.</p></div></div></section>
      <ContactInfo />

      <section className="bg-white py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">Book Recovery</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 mb-6 leading-tight">
                Request Vehicle Recovery
              </h2>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6">
                Need to book{" "}
                <Link href="/services/vehicle-recovery" className="text-primary font-medium hover:underline">
                  vehicle recovery
                </Link>{" "}
                or arrange breakdown assistance? Complete the form and our team will call or message you back to
                confirm the details.
              </p>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                Submitting the form sends your enquiry through WhatsApp. Please provide accurate vehicle and location
                details so we can understand your situation and discuss suitable recovery arrangements.
              </p>
              <div className="relative h-[280px] md:h-[360px] rounded-2xl overflow-hidden shadow-xl mt-8">
                <Image
                  src="/images/ahs-contact-team-member.webp"
                  alt="AHS Recovery team member taking a customer call"
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <div>
              <ContactRecoveryForm
                submitLabel="Request Recovery via WhatsApp"
                footnote={
                  <>
                    Submitting this form opens WhatsApp with your enquiry details. You will need to send the message
                    to complete your request. For urgent recovery assistance, please call {siteConfig.phoneDisplay}{" "}
                    directly.
                  </>
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28"><div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto"><div className="max-w-3xl mx-auto space-y-4"><h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 mb-6 leading-tight">What to Send Us</h2><p className="text-slate-600 leading-relaxed">Call 07883 546955, or send a WhatsApp message to the same number with:</p>
<ul className="space-y-4 text-slate-600 leading-relaxed"><li><strong>Where you are:</strong> the road name or postcode, the nearest junction or a landmark, and which way you were heading.</li><li><strong>The vehicle:</strong> make, model and registration, and whether it&apos;s a car or a van (and any load on board).</li><li><strong>What&apos;s wrong:</strong> for example it won&apos;t start, it has accident damage or a wheel won&apos;t turn, and whether it can roll and steer.</li><li><strong>Where it needs to go:</strong> a garage, your home or another address.</li><li><strong>Photos:</strong> only if it&apos;s safe to take them.</li></ul></div></div></section>
      <section className="bg-white py-20 md:py-28"><div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto"><div className="max-w-3xl mx-auto space-y-4"><h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 mb-6 leading-tight">What Happens Next</h2><p className="text-slate-600 leading-relaxed">Once we have your details, our team will call or message you back to confirm them and discuss availability and the recovery arrangements, including where the vehicle is going. If you&apos;ve had an accident, see <Link href="/services/accident-recovery" className="text-primary font-medium hover:underline">accident recovery</Link>; on a motorway, see <Link href="/services/motorway-breakdown-recovery" className="text-primary font-medium hover:underline">motorway breakdown recovery</Link>; for a planned move, see <Link href="/services/vehicle-transportation-delivery" className="text-primary font-medium hover:underline">vehicle transportation</Link>.</p></div></div></section>
      <ContactServiceArea />
      <ContactFAQ />
    </main>
  )
}
