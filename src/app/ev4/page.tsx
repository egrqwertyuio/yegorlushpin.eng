'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Zap, Trophy, Battery, Gauge } from 'lucide-react'
import ProjectGallery from '@/components/ProjectGallery'

const ev4Gallery = [
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/AccumulatorRenders/Accumulator_Exploded_Labeled.jpg', alt: 'EV4 accumulator labeled exploded view' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/AccumulatorRenders/Accumulator_Exploded_Clean.jpg', alt: 'EV4 accumulator exploded isometric' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/AccumulatorRenders/Accumulator_Front_Cutaway.jpg', alt: 'EV4 accumulator front cutaway' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/AccumulatorRenders/Accumulator_Angle_Cutaway.jpg', alt: 'EV4 accumulator angled cutaway' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/AccumulatorRenders/Module_28s4p_TrapPack.jpg', alt: '28s4p module bus bar layout' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/AccumulatorRenders/Accumulator_In_Chassis.jpg', alt: 'Accumulator installed in the EV4 chassis' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/BusBars/image0.jpeg', alt: 'Busbar assembly' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/BusBars/image1.jpeg', alt: 'Busbar testing' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/BusBars/image2.jpeg', alt: 'Fusible link' },
  { type: 'video' as const, src: '/images/projects/BearcatsElectricRacing/BusBars/linktesting.mov', alt: 'Fusible link testing video' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/3dModels/ModuleSpacerBlock_4Assembly_dwg1.png', alt: 'Module spacer block assembly' },
  { type: 'image' as const, src: '/images/projects/BearcatsElectricRacing/3dModels/HVIL_recepticle_dwg1.png', alt: 'HVIL receptacle drawing' },
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-cyber-yellow text-xs tracking-widest">
      {children}
    </span>
  )
}

function StatChip({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="cyber-card px-4 py-3 flex items-center gap-3">
      <Icon className="w-4 h-4 text-cyber-yellow flex-shrink-0" />
      <div>
        <p className="text-white text-sm font-semibold leading-tight">{value}</p>
        <p className="text-gray-500 text-xs font-mono">{label}</p>
      </div>
    </div>
  )
}

export default function EV4Page() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-cyber-yellow hover:text-cyber-yellow-bright transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span className="font-mono">Back to Projects</span>
        </Link>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <SectionLabel>// Bearcats Electric Racing</SectionLabel>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
            Battery Systems: <span className="text-cyber-yellow">Accumulator &amp; Cell Testing</span>
          </h1>
          <p className="text-gray-400 max-w-3xl leading-relaxed">
            The high-voltage accumulator for the EV4 Formula SAE electric car, built and shown at CEAS Expo 2026, and the cell testing and simulation work I&apos;m doing now to pick the next pack&apos;s cell and configuration.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            <StatChip icon={Zap} label="EV4 Pack Max" value="588 VDC" />
            <StatChip icon={Gauge} label="EV4 Peak Discharge" value="80 kW" />
            <StatChip icon={Trophy} label="CEAS Expo 2026" value="1st Place" />
            <StatChip icon={Battery} label="EV4 Pack Config" value="140s4p" />
          </div>
        </motion.div>

        {/* ============ EV4 ============ */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="px-2 py-1 bg-cyber-yellow/20 border border-cyber-yellow text-cyber-yellow text-xs font-mono">
              EV4 · 2025–2026
            </span>
            <span className="px-2 py-1 bg-cyber-orange/20 border border-cyber-orange text-cyber-orange text-xs font-mono">
              Built · 1st Place, CEAS Expo 2026
            </span>
          </div>
          <h2 className="section-heading">HV Accumulator</h2>
          <p className="text-gray-300 leading-relaxed mb-6 max-w-3xl">
            Supported the design, drafting, and validation of the EV4 high-voltage accumulator. As part of a
            9-person effort, I contributed busbar drafting, fusible-link validation, and 3D CAD work, shown at
            CEAS Expo 2026 where Bearcats Electric Racing took 1st place in the Student Organization category.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 max-w-2xl">
            <div className="cyber-card p-3">
              <p className="text-gray-500 text-xs font-mono">Pack</p>
              <p className="text-white text-sm">140s4p, 560× P30B</p>
            </div>
            <div className="cyber-card p-3">
              <p className="text-gray-500 text-xs font-mono">Voltage</p>
              <p className="text-white text-sm">588V max / 350V min</p>
            </div>
            <div className="cyber-card p-3">
              <p className="text-gray-500 text-xs font-mono">Discharge</p>
              <p className="text-white text-sm">80kW peak / 120A cont.</p>
            </div>
            <div className="cyber-card p-3">
              <p className="text-gray-500 text-xs font-mono">Module</p>
              <p className="text-white text-sm">28s4p, 112× P30B</p>
            </div>
          </div>

          <h3 className="text-cyber-yellow font-mono text-sm tracking-wider mb-3">What I Did</h3>
          <ul className="space-y-2 mb-6 max-w-3xl">
            {[
              'Drafted busbar and fusible-link manufacturing drawings for the pack’s overcurrent protection: nickel and copper bus bar geometry, the busbar board PCB, and the fusible-link strips.',
              'Validated fusible-link dimensions by measuring their trip behavior on the bench with an oscilloscope, checking real trip current against the drawing’s design margin.',
              '3D-modeled battery pack components in CAD (module spacer blocks, HVIL receptacles, spacer/lid assemblies, and washers) that went into the released drawing set.',
              'Supported physical integration of the finished HV accumulator assembly into the EV4 chassis.',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 bg-cyber-yellow rounded-full flex-shrink-0 mt-1.5" />
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ul>

          <ProjectGallery items={ev4Gallery} title="EV4 HV Accumulator" />

          <p className="text-gray-500 text-sm mt-4">
            Team: Patrick Mumford (design lead), Owen Halburnt, Michael Corbo, Will Mattis, Peter Bohlen,
            Neil Dighe, Rewat Katwal, Quan Nguyen, and myself.
          </p>
        </motion.section>

        {/* ============ Cell testing (full write-up lives on its own page) ============ */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="px-2 py-1 bg-cyber-yellow/20 border border-cyber-yellow text-cyber-yellow text-xs font-mono">
              Next-Gen Accumulator · 2026–2027
            </span>
            <span className="px-2 py-1 bg-black border border-white text-white text-xs font-mono">
              In Progress
            </span>
          </div>
          <h2 className="section-heading">Battery Cell Testing and Simulations</h2>
          <p className="text-gray-500 text-sm font-mono mb-6">
            By Yegor Lushpin and Hayden Geiger
          </p>

          <p className="text-gray-300 leading-relaxed mb-4 max-w-3xl">
            Before the next pack&apos;s cell and parallel count are locked, every candidate cell has to be tested
            for capacity, resistance, and heat. I built a bench rig, then an autonomous Raspberry Pi test rig,
            then used the measured data in a pack simulation to compare 3-parallel against 4-parallel.
          </p>
          <p className="text-gray-300 leading-relaxed mb-6 max-w-3xl">
            The full write-up covers six iterations, including the measurement mistakes I found in my own work
            along the way: a sense path that was never at the cell, and a number I called DCIR that was really a
            500 Hz AC impedance.
          </p>

          <Link
            href="/projects/battery-cell-testing-and-simulations"
            className="inline-flex items-center gap-2 px-6 py-3 border border-cyber-yellow text-cyber-yellow font-mono text-sm tracking-wider hover:bg-cyber-yellow/10 transition-colors"
          >
            Read the full engineering write-up
            <ArrowUpRight size={16} />
          </Link>
        </motion.section>
      </div>
    </div>
  )
}
