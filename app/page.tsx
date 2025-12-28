"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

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

const famousPeople = [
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
].sort((a, b) => a.name.localeCompare(b.name))

export default function HomePage() {
  const [age, setAge] = useState("")
  const router = useRouter()

  const handleDiscover = () => {
    if (age) {
      router.push(`/${age}`)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      {/* Editorial Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-end mix-blend-difference">
        <Link href="/" className="font-display text-2xl font-black tracking-tighter leading-none group">
          <span className="inline-block transition-transform group-hover:-translate-y-1">AGE</span>
          <span className="text-primary">LOGS</span>
        </Link>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] font-black tracking-[0.4em] uppercase opacity-40">The Archive of Ambition</span>
          <div className="h-px w-24 bg-foreground/20" />
        </div>
      </nav>

      {/* Cinematic Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-32">
        {/* Background Ambient Glows */}
        <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-radial-primary opacity-20 pointer-events-none" />
        <div className="absolute bottom-1/4 -right-1/4 w-[800px] h-[800px] bg-radial-secondary opacity-20 pointer-events-none" />

        <div className="max-w-5xl w-full text-center space-y-20 relative z-10">
          <div className="space-y-8">
            <h1 className="font-display text-7xl md:text-[11rem] font-black tracking-tighter leading-[0.8] uppercase animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
              AGELOGS <br />
              <span className="text-transparent border-t-0 bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-pulse">
                Legends
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed tracking-tight">
              Compare your journey with the world's defining figures. Discover what was built, lost, and found at every
              stage of life.
            </p>
          </div>

          {/* Discovery Input */}
          <div className="max-w-xl mx-auto relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary rounded-[2rem] blur-3xl opacity-10 group-focus-within:opacity-30 transition-opacity duration-1000" />
            <div className="relative glass-card p-2 rounded-[1.5rem] flex flex-col sm:flex-row gap-2 transition-transform duration-500 group-focus-within:scale-[1.02]">
              <div className="flex-1 relative flex items-center">
                <div className="pl-8 text-primary/40">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.5" />
                    <path d="M20 20L17 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleDiscover()}
                  placeholder="What is your age?"
                  className="w-full bg-transparent px-6 py-6 text-3xl font-display font-black outline-none placeholder:text-muted-foreground/20 appearance-none"
                />
              </div>
              <button
                onClick={handleDiscover}
                disabled={!age}
                className="bg-primary text-primary-foreground px-12 py-6 sm:py-0 rounded-[1.2rem] font-display font-black tracking-widest uppercase hover:bg-white transition-all active:scale-95 disabled:opacity-10 group/btn overflow-hidden relative"
              >
                <span className="relative z-10">Discover</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 flex flex-col items-center gap-6 opacity-30">
          <div className="text-[10px] font-black tracking-[0.5em] uppercase text-muted-foreground">
            Scroll to Browse
          </div>
          <div className="w-px h-20 bg-gradient-to-b from-foreground to-transparent" />
        </div>
      </section>

      {/* Exhibition Grid */}
      <section className="py-40 px-6 md:px-12 bg-background relative border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-32">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 border-b border-white/5 pb-20">
            <div className="space-y-6">
              <h2 className="font-display text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
                The <span className="text-primary italic">Archives</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm uppercase tracking-[0.2em] font-bold leading-relaxed">
              A curated digital exhibition of visionaries who reshaped the architecture of humanity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
            {famousPeople.map((person) => (
              <Link
                key={person.slug}
                href={`/${person.slug}`}
                className="group relative aspect-[4/5] overflow-hidden bg-card hover-lift"
              >
                {/* Image Layer */}
                <div className="absolute inset-0 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] scale-105 group-hover:scale-100">
                  <img
                    src={person.image || "/placeholder.svg"}
                    alt={person.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlay Layers */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700" />
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors duration-500" />

                {/* Content Layer */}
                <div className="absolute bottom-0 left-0 p-12 space-y-6 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black tracking-[0.4em] uppercase text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      Visionary No. 00{famousPeople.indexOf(person) + 1}
                    </span>
                    <h3 className="font-display text-4xl font-black tracking-tighter uppercase leading-none group-hover:text-glow-primary transition-all duration-500">
                      {person.name}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest leading-relaxed line-clamp-2 opacity-60 group-hover:opacity-100 group-hover:text-foreground transition-all duration-500">
                    {person.bio}
                  </p>
                  <div className="pt-4 overflow-hidden">
                    <span className="inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-700">
                      Explore Timeline
                      <svg width="16" height="8" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 4H14M14 4L11 1M14 4L11 7" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="py-40 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-20">
          <div className="font-display text-9xl md:text-[15rem] font-black tracking-tighter opacity-5 hover:opacity-100 hover:text-primary transition-all duration-1000 cursor-default select-none">
            AGELOGS
          </div>
        </div>
      </footer>
    </div>
  )
}
