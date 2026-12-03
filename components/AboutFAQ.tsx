import Link from "next/link"
import { ChevronDown, Phone, ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import type { ReactNode } from "react"

export interface AboutFaq {
  question: string
  answer: string
}

export const aboutFaqs: AboutFaq[] = [
  {
    "question": "Where is AHS Recovery based?",
    "answer": "AHS Recovery is based in Ilford, Essex, at 203 Tiptree Cres, Ilford IG5 0ST, United Kingdom."
  },
  {
    "question": "What areas does AHS Recovery cover?",
    "answer": "We provide local vehicle recovery within approximately 60 miles of Ilford, Essex. We also offer nationwide breakdown recovery and vehicle transportation throughout the UK."
  },
  {
    "question": "What types of vehicles can AHS Recovery recover?",
    "answer": "We assess the vehicle and collection conditions before confirming recovery. Contact us with your vehicle details so we can confirm suitable recovery arrangements."
  },
  {
    "question": "Can you recover vehicles from motorways?",
    "answer": "Yes, we offer motorway breakdown recovery services. If you break down on a motorway, follow official safety guidance (The Highway Code, rules 275 to 287) and contact us once you are in a safe location. If you are in immediate danger, call 999."
  },
  {
    "question": "Do you provide accident recovery?",
    "answer": "Yes, we provide accident recovery for vehicles involved in road traffic incidents. We can assess the situation and discuss suitable recovery arrangements."
  },
  {
    "question": "Do you offer nationwide vehicle transportation?",
    "answer": "Yes, AHS Recovery provides nationwide vehicle transportation and delivery across the UK. Contact us with your collection and delivery locations to discuss your requirements."
  },
  {
    "question": "How can I request vehicle recovery?",
    "answer": "Call us on 07883 546955. Tell us your location, vehicle type, the problem you are experiencing, and where you need the vehicle taken."
  },
  {
    "question": "What information should I provide when calling?",
    "answer": "Please provide your exact location, vehicle make and model, the nature of the breakdown or accident, and your preferred recovery destination. This helps us assess the job and arrange suitable equipment."
  },
  {
    "question": "I've broken down and don't have breakdown cover. Can AHS Recovery help?",
    "answer": "Yes. You don't need a breakdown policy to call us. Ring 07883 546955 with your location, the vehicle and where it needs to go, and we'll talk through the recovery. Our guide broken down with no breakdown cover explains what to do first."
  },
  {
    "question": "Do you only help after a breakdown?",
    "answer": "No. We also move vehicles that are planned in advance: a car bought at auction or from a dealer, a non-runner, or a car that is SORN, untaxed or has no MOT. See vehicle transportation and delivery and our guides to collecting a car from an auction or dealer and moving a SORN, untaxed or no-MOT car."
  },
  {
    "question": "Can you help with a flat battery or a car stuck off the road?",
    "answer": "Yes. We offer jump starts and winch-out recovery for vehicles stuck in mud, a ditch or soft ground. Tell us what has happened when you call so we can bring the right equipment."
  },
  {
    "question": "Do you move plant and machinery as well as cars?",
    "answer": "Yes. We offer plant haulage for machinery such as mini diggers. Tell us the machine, its weight if you know it, and both addresses. Our mini digger transport guide explains what to check first."
  }
]

const linkedAnswers: Record<string, ReactNode> = {
"What types of vehicles can AHS Recovery recover?": <> We assess the vehicle and collection conditions before confirming recovery. <Link href="/contact" className="text-primary font-medium hover:underline">Contact us</Link> with your vehicle details so we can confirm suitable recovery arrangements. </>,
"Can you recover vehicles from motorways?": <> Yes, we offer <Link href="/services/motorway-breakdown-recovery" className="text-primary font-medium hover:underline">motorway breakdown recovery</Link> services. If you break down on a motorway, follow official safety guidance (<Link href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" className="text-primary font-medium hover:underline" target="_blank" rel="noopener">The Highway Code, rules 275 to 287</Link>) and contact us once you are in a safe location. If you are in immediate danger, call 999. </>,
"Do you provide accident recovery?": <> Yes, we provide <Link href="/services/accident-recovery" className="text-primary font-medium hover:underline">accident recovery</Link> for vehicles involved in road traffic incidents. We can assess the situation and discuss suitable recovery arrangements. </>,
"Do you offer nationwide vehicle transportation?": <> Yes, AHS Recovery provides nationwide <Link href="/services/vehicle-transportation-delivery" className="text-primary font-medium hover:underline">vehicle transportation and delivery</Link> across the UK. Contact us with your collection and delivery locations to discuss your requirements. </>,
"How can I request vehicle recovery?": <> Call us on 07883 546955. <Link href="/contact" className="text-primary font-medium hover:underline">Tell us</Link> your location, vehicle type, the problem you are experiencing, and where you need the vehicle taken. </>,
"I've broken down and don't have breakdown cover. Can AHS Recovery help?": <> Yes. You don&apos;t need a breakdown policy to call us. Ring 07883 546955 with your location, the vehicle and where it needs to go, and we&apos;ll talk through the recovery. Our guide <Link href="/blog/broken-down-no-breakdown-cover" className="text-primary font-medium hover:underline">broken down with no breakdown cover</Link> explains what to do first. </>,
"Do you only help after a breakdown?": <> No. We also move vehicles that are planned in advance: a car bought at auction or from a dealer, a non-runner, or a car that is SORN, untaxed or has no MOT. See <Link href="/services/vehicle-transportation-delivery" className="text-primary font-medium hover:underline">vehicle transportation and delivery</Link> and our guides to <Link href="/blog/collecting-a-car-from-an-auction-or-dealer" className="text-primary font-medium hover:underline">collecting a car from an auction or dealer</Link> and <Link href="/blog/moving-a-sorn-untaxed-or-no-mot-car" className="text-primary font-medium hover:underline">moving a SORN, untaxed or no-MOT car</Link>. </>,
"Can you help with a flat battery or a car stuck off the road?": <> Yes. We offer <Link href="/services/jump-starts" className="text-primary font-medium hover:underline">jump starts</Link> and <Link href="/services/winch-out-recovery" className="text-primary font-medium hover:underline">winch-out recovery</Link> for vehicles stuck in mud, a ditch or soft ground. Tell us what has happened when you call so we can bring the right equipment. </>,
"Do you move plant and machinery as well as cars?": <> Yes. We offer <Link href="/services/plant-haulage" className="text-primary font-medium hover:underline">plant haulage</Link> for machinery such as mini diggers. Tell us the machine, its weight if you know it, and both addresses. Our <Link href="/blog/mini-digger-transport-guide" className="text-primary font-medium hover:underline">mini digger transport guide</Link> explains what to check first. </>,
}

export default function AboutFAQ() {
  return (
    <section className="bg-white py-24">
      <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">Common Questions</span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {aboutFaqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-slate-50 open:border-primary/40 open:bg-primary/5"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 font-bold text-slate-900 text-base md:text-lg">
                {faq.question}
                <ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed px-5 md:px-6 pb-4 md:pb-5">
                {linkedAnswers[faq.question] ?? faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center mt-16 pt-12 border-t border-slate-200">
          <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-3">
            Need Vehicle Recovery Assistance?
          </h3>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Whether you need local breakdown recovery in Ilford or nationwide vehicle transportation,{" "}
            <Link href="/services" className="text-primary font-medium hover:underline">
              AHS Recovery
            </Link>{" "}
            is ready to discuss your requirements. Call us to explain your situation and arrange suitable recovery
            assistance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="flex items-center justify-center gap-3 bg-primary text-background-dark px-8 py-4 rounded-lg font-black text-lg hover:scale-[1.02] transition-transform w-full sm:w-auto"
            >
              <Phone className="w-5 h-5" />
              Call {siteConfig.phoneDisplay}
            </a>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 px-8 py-4 rounded-lg font-bold text-lg transition-colors w-full sm:w-auto"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
