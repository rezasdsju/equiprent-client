"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  ShieldCheck,
  Wallet,
} from "lucide-react"

const benefits = [
  {
    id: 1,
    title: "Affordable Rental Prices",
    description:
      "Get the equipment you need at competitive prices without the high cost of ownership.",
    icon: Wallet,
  },
  {
    id: 2,
    title: "Verified Equipment Owners",
    description:
      "Rent with confidence from verified equipment owners and trusted providers.",
    icon: BadgeCheck,
  },
  {
    id: 3,
    title: "Flexible Rental Periods",
    description:
      "Choose rental durations that fit your project, whether you need equipment for a day or longer.",
    icon: CalendarClock,
  },
  {
    id: 4,
    title: "Secure Payments",
    description:
      "Enjoy a safe and reliable payment experience when booking your equipment.",
    icon: ShieldCheck,
  },
]

const WhyChooseUs = () => {
  const shouldReduceMotion = useReducedMotion() ?? false

  return (
    <section
      id="why-choose-us"
      className="relative isolate overflow-hidden border-t border-border/60 bg-muted/40 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="absolute -top-32 right-0 -z-10 size-80 rounded-full bg-amber-400/10 blur-[120px] dark:bg-amber-400/5"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase dark:text-amber-400">
              <span className="h-px w-8 bg-amber-500/60" />
              Why EquipRent
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Heavy iron.{" "}
              <span className="text-amber-500 dark:text-amber-400">
                Light paperwork.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              Four reasons renters and owners keep EquipRent on speed dial — no
              showroom, no middlemen, no surprises.
            </p>

            <Link
              href="/all-equipments"
              className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
            >
              Start renting
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon

              return (
                <motion.div
                  key={benefit.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={
                    shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-xl dark:shadow-black/20"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-10 -right-10 size-28 rounded-full bg-amber-400/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-amber-400/15 text-amber-600 transition-colors duration-300 group-hover:bg-amber-400 group-hover:text-zinc-950 dark:text-amber-400 dark:group-hover:text-zinc-950">
                      <Icon className="size-6" />
                    </span>

                    <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground/50">
                      0{benefit.id}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {benefit.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
