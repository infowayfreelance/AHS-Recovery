import type { ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Phone,
  ChevronDown,
  AlertTriangle,
  TriangleAlert,
  PowerOff,
  CircleAlert,
  Car,
  CarFront,
  Warehouse,
  Search,
  ClipboardList,
  MessageSquare,
  Truck,
} from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { buildMetadata } from "@/lib/seo"

export const metadata = { ...buildMetadata({
  title: "Accident Recovery in Ilford & Essex | AHS Recovery",
  description:
    "Accident-damaged car or van? AHS Recovery collects suitable vehicles across Ilford, Essex and nearby areas, once the scene is safe. Call 07883 546955.",
  path: "/services/accident-recovery",
  ogTitle: "Accident Recovery Ilford & Essex | AHS Recovery",
  ogDescription:
    "Accident-damaged car or van? AHS Recovery collects suitable vehicles across Ilford, Essex and nearby areas, once the scene is safe. Call 07883 546955.",
  ogImage: {
    url: `${siteConfig.siteUrl}/images/accident-recovery-og-image.jpg`,
    width: 1200,
    height: 630,
    alt: "AHS Recovery flatbed loading an accident-damaged van outside the workshop in Ilford",
  },
}), title: { absolute: "Accident Recovery in Ilford & Essex | AHS Recovery" } }

const safetySteps = [
  {
    title: "Stop Safely",
    description: "Stop your vehicle as soon as it is safe and switch off the engine. Use hazard warning lights when appropriate.",
  },
  {
    title: "Check for Injuries",
    description: "Check yourself and your passengers for injuries. Call 999 if anyone is injured or there is immediate danger.",
  },
  {
    title: "Move to Safety",
    description: "If it is safe, move away from traffic and damaged vehicles. Do not stand between vehicles or near unstable debris.",
  },
  {
    title: "Follow Official Instructions",
    description: "Follow instructions from police, emergency services or road authorities. Do not move the vehicle if its removal has not been authorised. If details can't be swapped at the scene, see Your Legal Duties After a Collision below.",
  },
  {
    title: "Arrange Accident Recovery",
    description: "Once the scene is safe and vehicle removal is permitted, contact AHS Recovery and provide your location and vehicle details.",
  },
]

const situations = [
  {
    icon: TriangleAlert,
    title: "Minor Collision Damage",
    description: "Even a minor accident can cause hidden mechanical or structural problems. We can recover vehicles that may be unsafe to drive following a collision.",
  },
  {
    icon: PowerOff,
    title: "Non-Running Vehicle Recovery",
    description: "If your engine will not start after an accident, we can assess the vehicle and arrange suitable transportation to a garage or another agreed destination.",
  },
  {
    icon: CircleAlert,
    title: "Damaged Wheels or Suspension",
    description: "Accidents can damage tyres, wheels, steering and suspension components. These vehicles may need additional preparation or equipment for careful loading.",
  },
  {
    icon: Car,
    title: "Bodywork Damage",
    description: "Broken bumpers, loose panels and damaged bodywork can make driving unsafe. We assess visible damage and consider any loose components before collection.",
  },
  {
    icon: CarFront,
    title: "Single-Vehicle Accident Recovery",
    description: "We assist with suitable cars and vans involved in single-vehicle accidents, once the scene is safe, accessible and cleared for recovery.",
  },
  {
    icon: Warehouse,
    title: "Post-Accident Garage Transportation",
    description: "We transport accident-damaged vehicles to an agreed garage, repair centre, storage facility, home or another suitable destination.",
  },
]

const situationLinkedDescriptions: Record<string, ReactNode> = {
  "Minor Collision Damage": (
    <>
      Even a minor accident can cause hidden mechanical or structural problems. We can{" "}
      <Link href="/services/vehicle-recovery" className="text-primary font-medium hover:underline">
        recover vehicles
      </Link>{" "}
      that may be unsafe to drive following a collision.
    </>
  ),
  "Non-Running Vehicle Recovery": (
    <>
      If your engine will not start after an accident, we can assess the vehicle and arrange{" "}
      <Link href="/services/vehicle-transportation-delivery" className="text-primary font-medium hover:underline">
        suitable transportation
      </Link>{" "}
      to a garage or another agreed destination.
    </>
  ),
  "Damaged Wheels or Suspension": (
    <>
      Accidents can damage tyres, wheels, steering and suspension components. These vehicles may need additional
      preparation or{" "}
      <Link href="/about" className="text-primary font-medium hover:underline">
        equipment
      </Link>{" "}
      for careful loading.
    </>
  ),
  "Bodywork Damage": (
    <>
      Broken bumpers, loose panels and damaged bodywork can make driving unsafe. We assess visible damage and
      consider any loose components before{" "}
      <Link href="/contact" className="text-primary font-medium hover:underline">
        collection
      </Link>
      .
    </>
  ),
  "Single-Vehicle Accident Recovery": (
    <>
      We assist with suitable{" "}
      <Link href="/services/vehicle-recovery" className="text-primary font-medium hover:underline">
        cars and vans
      </Link>{" "}
      involved in single-vehicle accidents, once the scene is safe, accessible and cleared for recovery.
    </>
  ),
  "Post-Accident Garage Transportation": (
    <>
      We transport accident-damaged vehicles to an agreed garage, repair centre,{" "}
      <Link href="/services/vehicle-transportation-delivery" className="text-primary font-medium hover:underline">
        storage facility, home
      </Link>{" "}
      or another suitable destination.
    </>
  ),
}

const processSteps = [
  {
    number: "1",
    title: "Contact AHS Recovery",
    description: `Once the accident scene is safe, call ${siteConfig.phoneDisplay} to request accident recovery assistance.`,
  },
  {
    number: "2",
    title: "Share Vehicle Details",
    description: "Provide your exact location, vehicle make and model, visible damage and intended destination. Photographs can help, but only take them when it is safe.",
  },
  {
    number: "3",
    title: "Recovery Assessment",
    description: "We assess the vehicle's condition, weight, access restrictions and loading requirements to select suitable recovery equipment.",
  },
  {
    number: "4",
    title: "Collection and Transportation",
    description: "Once vehicle removal is permitted, we arrange careful loading, secure the vehicle and transport it to your agreed destination.",
  },
]

const benefits = [
  {
    icon: Search,
    title: "Vehicle Condition Assessment",
    description: "We review visible damage and check whether the vehicle can roll, steer and brake before deciding how it should be recovered.",
  },
  {
    icon: Truck,
    title: "Suitable Recovery Equipment",
    description: "We assess the vehicle and circumstances before confirming a suitable recovery method.",
  },
  {
    icon: ClipboardList,
    title: "Careful Loading and Transport",
    description: "We consider damaged components, vehicle stability and access restrictions before loading. The vehicle is then secured for transportation.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description: "We discuss collection arrangements, recovery requirements and the intended destination before transportation begins.",
  },
]

const processLinkedDescriptions: Record<string, ReactNode> = {
  "Share Vehicle Details": (
    <>
      Provide your exact location, vehicle make and model, visible damage and{" "}
      <Link href="/services/vehicle-transportation-delivery" className="text-primary font-medium hover:underline">
        intended destination
      </Link>
      . Photographs can help, but only take them when it is safe.
    </>
  ),
  "Recovery Assessment": (
    <>
      We assess the vehicle&apos;s condition, weight, access restrictions and loading requirements to select
      suitable{" "}
      <Link href="/about" className="text-primary font-medium hover:underline">
        recovery equipment
      </Link>
      .
    </>
  ),
}

const benefitLinkedDescriptions: Record<string, ReactNode> = {
  "Suitable Recovery Equipment": (
    <>
      We assess the vehicle and circumstances before confirming a suitable recovery method, including{" "}
      <Link href="/services/4x4-off-road-recovery" className="text-primary font-medium hover:underline">
        off-road recovery
      </Link>{" "}
      where required.
    </>
  ),
}

const relatedServices = [
  {
    slug: "rtc-recovery",
    title: "RTC Recovery",
    description: "Recovery support for road traffic collisions involving active accident scenes, multiple vehicles or more complex incident requirements.",
  },
  {
    slug: "specialist-accident-recovery",
    title: "Specialist Accident Recovery",
    description: "For severely damaged, overturned, difficult-to-access or heavily damaged vehicles requiring specialist lifting, extraction or loading equipment.",
  },
  {
    slug: "vehicle-recovery",
    title: "Vehicle Recovery",
    description: "General vehicle recovery for broken-down, damaged and non-running vehicles that need transportation.",
  },
]

const faqs = [
  {
    "question": "When should an accident-damaged vehicle be recovered?",
    "answer": "A vehicle should be recovered if damage to its wheels, steering, suspension, brakes, bodywork or mechanical systems makes it unsafe to drive."
  },
  {
    "question": "Can you recover a car that will not start after an accident?",
    "answer": "Yes. We can assist with many non-running accident-damaged vehicles once the scene is safe and suitable recovery access is available."
  },
  {
    "question": "Can you recover a vehicle with damaged or locked wheels?",
    "answer": "Many vehicles with damaged or locked wheels can be recovered using suitable equipment. The recovery method depends on the vehicle's condition and accessibility."
  },
  {
    "question": "Can you move a vehicle before the police finish at the accident scene?",
    "answer": "No. Vehicle removal must wait until police, emergency services or relevant authorities have permitted it, where their clearance is required."
  },
  {
    "question": "Where can you transport my accident-damaged vehicle?",
    "answer": "We can arrange transportation to an agreed garage, repair centre, storage facility, home or another suitable destination."
  },
  {
    "question": "What is the difference between accident recovery and specialist accident recovery?",
    "answer": "Standard accident recovery covers suitable damaged cars and vans that can be collected using normal recovery procedures. Specialist accident recovery is intended for more complex situations involving severe damage, overturned vehicles or difficult extraction."
  },
  {
    "question": "Do I have to report the accident to the police?",
    "answer": "If you didn't give your name and address at the scene, the Highway Code says you must report the collision to the police as soon as reasonably practicable, and in any case within 24 hours. If someone was injured and you didn't show your insurance certificate at the time, you must also report it within 24 hours. See rules 286 and 287 of the Highway Code."
  },
  {
    "question": "What should I tell you when I call?",
    "answer": "Your exact location, the vehicle make and model, the damage you can see, whether it can roll and steer, and where you want it taken. Photos help, but only take them when it is safe."
  },
  {
    "question": "Can you recover a van after an accident?",
    "answer": "Yes, for suitable vans. Tell us the make, model and any load on board, and we'll check how it can be recovered. A badly damaged or overturned vehicle may need specialist accident recovery."
  },
  {
    "question": "What if the police have already moved my vehicle?",
    "answer": "Contact the police force that dealt with the accident to find out where the vehicle is and how to get it released. Once it's released, call 07883 546955 if you need it moved to a garage, home or another address."
  },
  {
    "question": "Should I speak to my insurer before choosing where the vehicle goes?",
    "answer": "If you're making a claim, it's worth checking first. Some insurers want the vehicle taken to a particular repairer. Tell us the destination once you know it."
  },
  {
    "question": "Is accident recovery the same as RTC recovery?",
    "answer": "Not quite. RTC recovery is for active road traffic collision scenes, multiple vehicles or more complex incidents. Our guide to RTC recovery vs accident recovery explains the difference."
  },
  {
    "question": "Which areas do you cover for accident recovery?",
    "answer": "Ilford, Essex and surrounding areas within approximately 60 miles. We also offer vehicle transportation within that area."
  }
]

function linkedAnswer(answer: string) {
  const links: Record<string, string> = {
    "rules 286 and 287 of the Highway Code": "https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287",
    "specialist accident recovery": "/services/specialist-accident-recovery",
    "RTC recovery vs accident recovery": "/blog/rtc-recovery-vs-accident-recovery",
    "RTC recovery": "/services/rtc-recovery",
    "vehicle transportation": "/services/vehicle-transportation-delivery",
  }
  return answer.split(/(rules 286 and 287 of the Highway Code|specialist accident recovery|RTC recovery vs accident recovery|RTC recovery|vehicle transportation)/g).map((part, index) =>
    links[part] ? <Link key={index} href={links[part]} className="text-primary font-medium hover:underline" {...(links[part].startsWith("https:") ? { target: "_blank", rel: "noopener" } : {})}>{part}</Link> : part
  )
}

export default function AccidentRecoveryPage() {
  const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://ahsrecovery.co.uk/services/accident-recovery#service",
  "name": "Accident Recovery",
  "serviceType": "Accident Vehicle Recovery",
  "provider": {
    "@id": "https://ahsrecovery.co.uk/#business"
  },
  "url": "https://ahsrecovery.co.uk/services/accident-recovery",
  "description": "Accident recovery and transportation for suitable damaged, non-running cars and vans in Ilford, Essex and surrounding areas, once the scene is safe and removal is permitted.",
  "areaServed": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "addressLocality": "Ilford, Essex"
    },
    "geoRadius": "96560"
  },
  "isRelatedTo": [
    {
      "@type": "Service",
      "name": "RTC Recovery",
      "url": "https://ahsrecovery.co.uk/services/rtc-recovery"
    },
    {
      "@type": "Service",
      "name": "Specialist Accident Recovery",
      "url": "https://ahsrecovery.co.uk/services/specialist-accident-recovery"
    }
  ]
}

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.siteUrl}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: "Accident Recovery",
        item: `${siteConfig.siteUrl}/services/accident-recovery`,
      },
    ],
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://ahsrecovery.co.uk/services/accident-recovery#faq",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* 1. Hero */}
      <section className="relative w-full overflow-hidden border-b border-white/5 min-h-[75vh] flex items-center">
        <Image
          src="/images/ahs-accident-recovery-hero-ilford.webp"
          alt="AHS Recovery flatbed loading an accident-damaged van outside the workshop in Ilford"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark/95 via-background-dark/85 to-background-dark" />

        <div className="relative z-10 w-full px-6 md:px-20 lg:px-40 py-16 md:py-20">
          <div className="max-w-3xl mx-auto lg:mx-0 space-y-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Careful Post-Accident Vehicle Recovery
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Professional Accident Recovery
            </h1>

            <div className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed space-y-4">
              <p>
                We provide car accident recovery and post-accident vehicle recovery for suitable cars and vans.
                Whether your vehicle has minor collision damage, broken wheels or mechanical problems, we assess its
                condition before arranging safe recovery.
              </p>
              <p>
                Based in {siteConfig.location}, we cover Ilford, Essex and surrounding areas within approximately 60 miles,
                alongside{" "}
                <Link href="/services/breakdown-assistance" className="text-primary font-medium hover:underline">
                  breakdown recovery
                </Link>{" "}
                and{" "}
                <Link
                  href="/services/vehicle-transportation-delivery"
                  className="text-primary font-medium hover:underline"
                >
                  vehicle transportation
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex-1 whitespace-nowrap bg-primary text-background-dark px-6 py-4 rounded-lg font-black text-base flex items-center justify-center gap-2.5 hover:scale-[1.02] transition-transform"
              >
                <Phone className="w-5 h-5 flex-shrink-0" />
                Call Now: {siteConfig.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="flex-1 whitespace-nowrap bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6 py-4 rounded-lg font-bold text-base transition-colors text-center flex items-center justify-center"
              >
                Request Accident Recovery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What to Do After an Accident */}
      <section className="bg-navy-accent py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">Before Recovery Begins</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-4 mb-4">What to Do After an Accident</h2>
            <p className="text-slate-400 text-base md:text-lg">
              Your safety comes first after a road traffic accident. Before arranging accident vehicle recovery,
              follow these important steps.
            </p>
          </div>

          <div className="max-w-3xl mx-auto rounded-2xl border-2 border-primary/30 bg-background-dark p-8 md:p-10">
            <ol className="space-y-6">
              {safetySteps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-background-dark font-black flex items-center justify-center text-sm">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-white font-bold mb-1">{step.title}</h3>
                    <p className="text-slate-300 leading-relaxed">
                      {index === safetySteps.length - 1 ? (
                        <>
                          Once the scene is safe and vehicle removal is permitted,{" "}
                          <Link href="/contact" className="text-primary font-medium hover:underline">
                            contact AHS Recovery
                          </Link>{" "}
                          and provide your location and vehicle details.
                        </>
                      ) : (
                        step.description
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 pt-6 border-t border-white/10 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-slate-400 text-sm leading-relaxed">
                <strong className="text-slate-300">Important:</strong> Do not attempt to drive an accident-damaged
                vehicle if its steering, brakes, wheels or suspension may be affected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Accident Recovery Services We Provide */}
      <section className="bg-white py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">When We Can Help</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">
              Accident Recovery Services We Provide
            </h2>
            <p className="text-slate-500 text-base md:text-lg">
              AHS Recovery provides damaged vehicle recovery for different accident situations. We assess vehicle
              damage, accessibility and loading requirements before arranging collection.
            </p>
          </div>

          <div className="relative h-56 md:h-72 rounded-2xl overflow-hidden mb-10 max-w-4xl mx-auto">
            <Image
              src="/images/accident-recovery-residential-street-collection.webp"
              alt="AHS Recovery collecting an accident-damaged car from a residential street"
              fill
              loading="lazy"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {situations.map((situation) => (
              <div key={situation.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <situation.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1.5">{situation.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {situationLinkedDescriptions[situation.title] ?? situation.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How Our Accident Recovery Works */}
      <section className="bg-navy-accent py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">How It Works</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-4 mb-4">How Our Accident Recovery Works</h2>
            <p className="text-slate-400 text-base md:text-lg">
              Our accident recovery process is designed to make vehicle collection and transportation
              straightforward.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-16">
            {processSteps.map((step) => (
              <div key={step.number} className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-background-dark border-2 border-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-black text-2xl">{step.number}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-slate-400 text-sm max-w-[240px]">
                  {processLinkedDescriptions[step.title] ?? step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="relative h-56 md:h-72 rounded-2xl overflow-hidden mb-12 max-w-4xl mx-auto">
            <Image
              src="/images/accident-recovery-countryside-sunset-suv.webp"
              alt="AHS Recovery flatbed transporting an accident-damaged SUV at sunset"
              fill
              loading="lazy"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>

          <div className="text-center">
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="inline-flex items-center gap-3 bg-primary text-background-dark px-8 py-4 rounded-lg font-black text-lg hover:scale-[1.02] transition-transform"
            >
              <Phone className="w-5 h-5" />
              Request Accident Recovery
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">Your Legal Duties After a Collision</h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">If a collision causes damage or injury to another person, vehicle, animal or property, the Highway Code says you must stop. Give your name and address, the vehicle owner&apos;s name and address and the registration number to anyone who reasonably needs them.</p>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">If you don&apos;t give your name and address at the scene, you must report the collision to the police as soon as reasonably practicable, and in any case within 24 hours. If someone is injured and you don&apos;t show your insurance certificate at the time, you must also report it to the police within 24 hours. Source: <Link href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" className="text-primary font-medium hover:underline" target="_blank" rel="noopener">Highway Code rules 286 and 287</Link>.</p>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">Once your duties are done and the scene is safe, call 07883 546955 to arrange recovery.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">If the Police Have Already Moved Your Vehicle</h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">Sometimes the police arrange for a vehicle to be removed from the scene. Contact the police force that dealt with the accident to find out where it is and how to get it released. Once it&apos;s released, we can move it to your garage, home or another agreed address.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">Choosing Where Your Vehicle Goes</h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">You decide where the vehicle is taken: a garage, repair centre, storage facility, your home or another address. If you&apos;re making an insurance claim, check with your insurer first, as some want the vehicle taken to a particular repairer. Tell us the destination when you call, and see <Link href="/services/vehicle-transportation-delivery" className="text-primary font-medium hover:underline">vehicle transportation</Link> for longer journeys.</p>
          </div>
        </div>
      </section>

      {/* 5. Safe and Reliable Accident Recovery */}
      <section className="bg-white py-20 md:py-28">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">AHS Recovery</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">
              Safe and Reliable Accident Recovery
            </h2>
            <p className="text-slate-500 text-base md:text-lg">
              Accident-damaged vehicles require careful handling. AHS Recovery focuses on safe collection, suitable
              equipment and clear communication throughout the recovery process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mb-16">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1.5">{benefit.title}</h3>
                  <p className="text-slate-500 leading-relaxed">
                    {benefitLinkedDescriptions[benefit.title] ?? benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-2 items-center mb-16">
            <div className="relative h-56 md:h-full min-h-[260px]">
              <Image
                src="/images/accident-recovery-countryside-winch-misty.webp"
                alt="AHS Recovery winching an accident-damaged car from a roadside ditch"
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 md:p-10 text-center md:text-left">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Prepared for Every Accident Scene</h3>
              <p className="text-slate-600 leading-relaxed">
                From residential streets to rural roadsides, our recovery vehicles are equipped to collect
                accident-damaged cars and vans safely and transport them to your agreed destination.
              </p>
            </div>
          </div>

          <div className="max-w-3xl mx-auto border-t border-slate-200 pt-10">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Related Recovery Services</h3>
            <p className="text-slate-500 mb-6">
              Depending on the type of accident, another{" "}
              <Link href="/services" className="text-primary font-medium hover:underline">
                recovery service
              </Link>{" "}
              may be more suitable. Not sure which one fits? Read our guide to <Link href="/blog/rtc-recovery-vs-accident-recovery" className="text-primary font-medium hover:underline">RTC recovery vs accident recovery</Link>.
            </p>
            <div className="space-y-5">
              {relatedServices.map((related) => (
                <div key={related.slug}>
                  <Link
                    href={`/services/${related.slug}`}
                    className="text-primary font-bold hover:underline"
                  >
                    {related.title}
                  </Link>
                  <p className="text-slate-500 text-sm leading-relaxed mt-1">{related.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Accident Recovery FAQs */}
      <section className="bg-navy-accent py-24">
        <div className="px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">Common Questions</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-4 mb-4">Accident Recovery FAQs</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-white/10 bg-background-dark open:border-primary/40"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 font-bold text-white text-base md:text-lg">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed px-5 md:px-6 pb-4 md:pb-5">
                  {faq.question === "What is the difference between accident recovery and specialist accident recovery?" ? (
                    <>
                      Standard accident recovery covers suitable damaged cars and vans that can be collected using
                      normal recovery procedures.{" "}
                      <Link
                        href="/services/specialist-accident-recovery"
                        className="text-primary font-medium hover:underline"
                      >
                        Specialist accident recovery
                      </Link>{" "}
                      is intended for more complex situations involving severe damage, overturned vehicles or
                      difficult extraction.
                    </>
                  ) : (
                    linkedAnswer(faq.answer)
                  )}
                </p>
              </details>
            ))}
          </div>

          <div className="max-w-3xl mx-auto text-center mt-16 pt-12 border-t border-white/10">
            <h3 className="text-white text-2xl md:text-3xl font-black mb-3">Need Accident Recovery Assistance?</h3>
            <p className="text-slate-400 leading-relaxed mb-8">
              If your vehicle has been involved in an accident and cannot be driven safely,{" "}
              <Link href="/contact" className="text-primary font-medium hover:underline">
                contact AHS Recovery
              </Link>{" "}
              once the scene is secure. Tell us your vehicle&apos;s location, visible damage and preferred
              destination so we can assess the recovery requirements.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center justify-center gap-3 bg-primary text-background-dark px-8 py-4 rounded-lg font-black text-lg hover:scale-[1.02] transition-transform w-full sm:w-auto"
              >
                <Phone className="w-5 h-5" />
                Call Now: {siteConfig.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-lg font-bold text-lg transition-colors w-full sm:w-auto"
              >
                Request Accident Recovery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
