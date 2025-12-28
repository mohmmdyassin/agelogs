"use client"

import { use } from "react"
import Link from "next/link"

// Import all people data from the user's data folder
import billGates from "@/data/bill-gates.json"
import brianChesky from "@/data/brian-chesky.json"
import cardiB from "@/data/cardi-b.json"
import drake from "@/data/drake.json"
import elonMusk from "@/data/elon-musk.json"
import evanSpiegel from "@/data/evan-spiegel.json"
import jackDorsey from "@/data/jack-dorsey.json"
import jackMa from "@/data/jack-ma.json"
import jeffBezos from "@/data/jeff-bezos.json"
import jenniferLopez from "@/data/jennifer-lopez.json"
import kanyeWest from "@/data/kanye-west.json"
import larryEllison from "@/data/larry-ellison.json"
import markZuckerberg from "@/data/mark-zuckerberg.json"
import nickiMinaj from "@/data/nicki-minaj.json"
import peterThiel from "@/data/peter-thiel.json"
import peterLevels from "@/data/pieter-levels.json"
import samAltman from "@/data/sam-altman.json"
import shakira from "@/data/shakira.json"
import steveJobs from "@/data/steve-jobs.json"
import taylorSwift from "@/data/taylor-swift.json"
import travisKalanick from "@/data/travis-kalanick.json"

const allPeople = [
  billGates,
  brianChesky,
  cardiB,
  drake,
  elonMusk,
  evanSpiegel,
  jackDorsey,
  jackMa,
  jeffBezos,
  jenniferLopez,
  kanyeWest,
  larryEllison,
  markZuckerberg,
  nickiMinaj,
  peterThiel,
  peterLevels,
  samAltman,
  shakira,
  steveJobs,
  taylorSwift,
  travisKalanick,
]

export default function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const isAge = !isNaN(Number(slug))

  if (isAge) {
    return <AgePage age={slug} />
  } else {
    return <PersonPage slug={slug} />
  }
}

// AGE PAGE COMPONENT
function AgePage({ age }: { age: string }) {
  const ageNum = Number.parseInt(age)

  const getPersonAtAge = (person: any) => {
    const event = person.timeline.find((t: any) => t.age === ageNum)
    return event ? event.event : null
  }

  const peopleAtAge = allPeople
    .map((person) => ({
      ...person,
      event: getPersonAtAge(person),
    }))
    .filter((person) => person.event !== null)

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Editorial Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-end glass-card !bg-background/80">
        <Link href="/" className="font-display text-xl font-black tracking-tighter flex items-center gap-4 group">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="group-hover:-translate-x-1 transition-transform"
          >
            <path
              d="M19 12H5M5 12L12 19M5 12L12 5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="opacity-40 group-hover:opacity-100 transition-opacity uppercase tracking-[0.2em] text-[10px] font-black">
            Back to Archive
          </span>
        </Link>
        <div className="font-display text-lg font-black tracking-tighter uppercase leading-none">
          AGE<span className="text-primary">LOGS</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-40 space-y-32">
        <div className="text-center space-y-8 relative pt-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none opacity-[0.02]">
            <h1 className="font-display text-[25vw] font-black tracking-tighter uppercase leading-none">VITALITY</h1>
          </div>
          <div className="inline-block relative">
            <div className="absolute -inset-8 bg-primary opacity-20 blur-3xl animate-pulse" />
            <h2 className="text-8xl md:text-[12rem] font-display font-black tracking-tighter leading-none uppercase relative z-10">
              AGE {age}
            </h2>
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium uppercase tracking-[0.2em] relative z-10">
            A cross-section of legends at this temporal marker
          </p>
        </div>

        {peopleAtAge.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5">
            {peopleAtAge.map((person) => (
              <div
                key={person.slug}
                className="group relative glass-card p-12 space-y-12 overflow-hidden hover:bg-white/[0.02] transition-colors"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                  <span className="font-display text-8xl font-black italic">{person.name[0]}</span>
                </div>

                <div className="flex items-center gap-8">
                  <div className="w-24 h-24 rounded-full overflow-hidden border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700 ring-4 ring-primary/0 group-hover:ring-primary/20">
                    <img
                      src={person.image || "/placeholder.svg"}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-display font-black tracking-tighter uppercase leading-none group-hover:text-primary transition-colors">
                      {person.name}
                    </h3>
                    <span className="text-[10px] font-black tracking-[0.3em] uppercase opacity-40">
                      Verified Subject
                    </span>
                  </div>
                </div>

                <div className="space-y-8 relative pl-10">
                  <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-primary via-primary to-transparent" />
                  <p className="text-2xl md:text-3xl text-foreground font-light leading-relaxed italic text-pretty">
                    "{person.event}"
                  </p>
                  <Link
                    href={`/${person.slug}`}
                    className="inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary hover:text-white transition-colors"
                  >
                    ACCESS FULL ARCHIVE
                    <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
                      <path d="M0 4H14M14 4L11 1M14 4L11 7" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-40 text-center space-y-12 border border-white/5 bg-card/20 backdrop-blur-sm rounded-[2rem]">
            <h3 className="font-display text-4xl font-black uppercase tracking-tighter opacity-10 italic">
              No matching records in the archive for this age.
            </h3>
            <Link
              href="/"
              className="inline-block bg-primary text-primary-foreground px-12 py-6 rounded-[1rem] font-display font-black tracking-[0.2em] uppercase hover:scale-[0.98] transition-all"
            >
              Try Another Age
            </Link>
          </div>
        )}
      </div>

      <footer className="py-20 text-center border-t border-white/5 opacity-20">
        <p className="text-[10px] font-black tracking-[0.5em] uppercase">Temporal Mapping Project // Vitality View</p>
      </footer>
    </div>
  )
}

// PERSON PAGE COMPONENT
function PersonPage({ slug }: { slug: string }) {
  const person = allPeople.find((p) => p.slug === slug)

  if (!person) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground font-display font-black text-2xl uppercase tracking-tighter opacity-20">
        Record Not Found.
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Minimal Nav */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference">
        <Link href="/" className="font-display text-xl font-black tracking-tighter flex items-center gap-4 group">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="group-hover:-translate-x-1 transition-transform"
          >
            <path
              d="M19 12H5M5 12L12 19M5 12L12 5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <span className="text-[10px] font-black tracking-[0.5em] uppercase opacity-40">
          Subject Profile // {person.slug}
        </span>
      </nav>

      {/* Cinematic Hero */}
      <header className="relative min-h-[80vh] flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
        <div className="absolute inset-0 grayscale opacity-20 blur-[2px] scale-110">
          <img src={person.image || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />

        <div className="max-w-6xl w-full grid md:grid-cols-[1fr_2fr] gap-20 relative z-10 items-center">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group shadow-[0_0_100px_rgba(0,0,0,0.8)]">
            <img
              src={person.image || "/placeholder.svg"}
              alt={person.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out"
            />
          </div>
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-primary font-display tracking-[0.5em] text-xs font-black uppercase">
                Legends Archive
              </span>
              <h1 className="font-display text-7xl md:text-[11rem] font-black tracking-tighter leading-[0.8] uppercase">
                {person.name.split(" ")[0]} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-muted-foreground/40 to-muted-foreground/10 italic">
                  {person.name.split(" ").slice(1).join(" ")}
                </span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed text-pretty max-w-xl">
              {person.bio}
            </p>
          </div>
        </div>
      </header>

      {/* Exhibition Timeline */}
      <section className="py-40 px-6 md:px-12 max-w-5xl mx-auto space-y-32">
        <div className="flex items-center gap-12">
          <h2 className="font-display text-5xl font-black uppercase tracking-tighter leading-none">
            The <span className="text-primary italic">Timeline</span>
          </h2>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        <div className="space-y-px bg-white/5 border border-white/5">
          {person.timeline.map((item: any, i: number) => (
            <div
              key={i}
              className="group grid grid-cols-[100px_1fr] md:grid-cols-[200px_1fr] gap-12 py-24 px-8 md:px-16 hover:bg-white/[0.02] transition-colors border-b border-white/5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-primary transition-all duration-700" />

              <div className="flex flex-col items-center justify-center">
                <span className="font-display text-5xl md:text-8xl font-black text-muted-foreground/10 group-hover:text-primary group-hover:text-glow-primary transition-all duration-700 leading-none">
                  {item.age}
                </span>
                <span className="text-[10px] font-black tracking-[0.4em] uppercase opacity-20 group-hover:opacity-40 transition-opacity">
                  Years Old
                </span>
              </div>

              <div className="space-y-10 pt-4 relative">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2L15 8L22 9L17 14L18 21L12 17L6 21L7 14L2 9L9 8L12 2Z" />
                  </svg>
                </div>
                <p className="text-2xl md:text-4xl font-light leading-[1.4] text-balance tracking-tight group-hover:text-foreground transition-colors duration-500">
                  {item.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Person Page Footer */}
      <footer className="py-40 px-6 md:px-12 border-t border-white/5 text-center space-y-12">
        <Link
          href="/"
          className="font-display text-4xl font-black tracking-tighter opacity-10 hover:opacity-100 transition-opacity uppercase"
        >
          Return to Archive
        </Link>
        <p className="text-[9px] text-muted-foreground/20 uppercase tracking-[0.5em] font-black">
          Digital Legacy Documented // Verified Entry No. {person.slug.toUpperCase()}
        </p>
      </footer>
    </div>
  )
}
