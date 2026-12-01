"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowUpRight,
  CalendarDays,
  CreditCard,
  PackageCheck,
  Search,
} from "lucide-react"

const steps = [
  {
    id: 1,
    title: "Browse Equipment",
    description:
      "Explore different equipment categories and find the right equipment for your needs.",
    icon: Search,
  },
  {
    id: 2,
    title: "Choose Rental Period",
    description:
      "Select your preferred rental dates based on your project requirements.",
    icon: CalendarDays,
  },
  {
    id: 3,
    title: "Book & Pay Securely",
    description:
      "Confirm your booking and complete the payment through a secure process.",
    icon: CreditCard,
  },
  {
    id: 4,
    title: "Get Your Equipment",
    description:
      "Receive your rented equipment and get started with your project.",
    icon: PackageCheck,
  },
]

const HowItWorks = () => {
  const shouldReduceMotion = useReducedMotion() ?? false

  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden border-t border-border/60 bg-muted/40 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="absolute -bottom-32 left-1/2 -z-10 size-80 -translate-x-1/2 rounded-full bg-amber-400/10 blur-[120px] dark:bg-amber-400/5"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase dark:text-amber-400">
            <span className="h-px w-8 bg-amber-500/60" />
            How it works
            <span className="h-px w-8 bg-amber-500/60" />
          </p>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-5xl">
            From search to site in{" "}
            <span className="text-amber-500 dark:text-amber-400">
              four steps.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Renting equipment is easy. Follow four simple steps and get the gear
            your project needs.
          </p>
        </motion.div>

        <div className="relative mt-12 sm:mt-14">
          <span
            aria-hidden
            className="absolute top-8 right-[12.5%] left-[12.5%] hidden border-t border-dashed border-border lg:block"
          />

          <div className="grid gap-0 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isLast = index === steps.length - 1

              return (
                <motion.div
                  key={step.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={
                    shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  className="group relative z-10 flex gap-5 pb-10 last:pb-0 sm:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  {!isLast && (
                    <span
                      aria-hidden
                      className="absolute top-16 bottom-0 left-8 w-px bg-border sm:hidden"
                    />
                  )}

                  <div className="relative shrink-0">
                    <span className="flex size-16 items-center justify-center rounded-2xl border border-border bg-background text-foreground shadow-sm transition-colors duration-300 group-hover:border-amber-400/60 group-hover:text-amber-600 dark:shadow-black/20 dark:group-hover:text-amber-400">
                      <Icon className="size-7" />
                    </span>

                    <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-amber-400 text-[10px] font-black text-zinc-950">
                      {step.id}
                    </span>
                  </div>

                  <div className="pt-1 lg:mt-5 lg:pt-0">
                    <h3 className="text-lg font-bold tracking-tight">
                      {step.title}
                    </h3>

                    <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground lg:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 text-center shadow-sm sm:flex-row sm:text-left dark:shadow-black/20"
        >
          <div>
            <p className="text-base font-bold tracking-tight">
              Ready when your project is.
            </p>
            <p className="text-sm text-muted-foreground">
              Browse hundreds of machines from verified owners.
            </p>
          </div>

          <Link
            href="/all-equipments"
            className="group inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-amber-400 px-5 text-sm font-bold text-zinc-950 transition-colors hover:bg-amber-300"
          >
            Find equipment
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
