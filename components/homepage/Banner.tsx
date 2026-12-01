"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Search,
  ShieldCheck,
} from "lucide-react"

import BannerImage from "@/app/assets/banner-4.jpg"
import DetailImage from "@/app/assets/banner-3.jpg"
import { Button } from "@/components/ui/button"

const popularCategories = [
  { label: "Construction", value: "Construction Equipment" },
  { label: "Photography", value: "Photography Equipment" },
  { label: "Vehicles", value: "Vehicles & Transportation" },
]

const trustPoints = ["Verified owners", "Secure checkout", "Flexible terms"]

const Banner = () => {
  const shouldReduceMotion = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
    animate: shouldReduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: "easeOut" as const },
  })

  const lineReveal = (delay: number) => ({
    initial: shouldReduceMotion ? false : { y: "110%" },
    animate: shouldReduceMotion ? undefined : { y: 0 },
    transition: { duration: 0.85, delay, ease: "easeOut" as const },
  })

  return (
    <section className="relative isolate overflow-hidden bg-[#f6f2e9] text-zinc-950 dark:bg-zinc-950 dark:text-white">
      <div aria-hidden className="hero-grid absolute inset-0" />
      <div
        aria-hidden
        className="absolute top-0 -left-40 size-[32rem] rounded-full bg-amber-400/20 blur-[120px] dark:bg-amber-400/10"
      />
      <div
        aria-hidden
        className="absolute -right-32 bottom-0 size-[26rem] rounded-full bg-amber-300/20 blur-[120px] dark:bg-amber-300/10"
      />

      <div className="relative mx-auto grid max-w-7xl min-w-0 gap-14 px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-950/10 bg-white/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-zinc-600 uppercase backdrop-blur sm:text-[11px] dark:border-white/15 dark:bg-white/5 dark:text-zinc-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-amber-400" />
            </span>
            Dhaka&apos;s equipment marketplace
          </motion.div>

          <h1 className="mt-6 text-[clamp(3rem,7vw,6rem)] leading-[0.84] font-black tracking-[-0.07em]">
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" {...lineReveal(0.05)}>
                RENT THE
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="block text-amber-400"
                {...lineReveal(0.13)}
              >
                MUSCLE.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="text-outline-hero block"
                {...lineReveal(0.21)}
              >
                SKIP THE
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" {...lineReveal(0.29)}>
                OVERHEAD.
              </motion.span>
            </span>
          </h1>

          <motion.p
            {...fadeUp(0.38)}
            className="mt-6 max-w-xl text-base leading-7 font-medium text-zinc-600 sm:text-lg dark:text-zinc-300"
          >
            Heavy iron, camera kits, vehicles, and more — from verified local
            owners, ready when your project is.
          </motion.p>

          <motion.form
            {...fadeUp(0.46)}
            action="/all-equipments"
            className="mt-8 max-w-2xl"
          >
            <div className="flex flex-col gap-2 rounded-2xl border border-zinc-950/10 bg-white/80 p-2 shadow-2xl shadow-zinc-950/5 backdrop-blur-md sm:flex-row sm:items-center dark:border-white/15 dark:bg-white/[0.07] dark:shadow-black/30">
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
                <label htmlFor="hero-search" className="sr-only">
                  Search equipment
                </label>
                <input
                  id="hero-search"
                  name="search"
                  type="search"
                  placeholder="Search excavators, cameras, vehicles..."
                  className="h-11 w-full rounded-xl bg-transparent pr-3 pl-9 text-sm text-zinc-950 placeholder:text-zinc-500 focus:outline-none dark:text-white"
                />
              </div>
              <Button
                type="submit"
                className="h-11 shrink-0 rounded-xl bg-amber-400 px-5 font-bold text-zinc-950 hover:bg-amber-300"
              >
                Find equipment
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
          </motion.form>

          <motion.div {...fadeUp(0.54)}>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-semibold tracking-[0.16em] uppercase">
                Popular
              </span>
              {popularCategories.map((category) => (
                <Link
                  key={category.value}
                  href={`/all-equipments?category=${encodeURIComponent(category.value)}`}
                  className="rounded-full border border-zinc-950/10 bg-white/60 px-2.5 py-1 font-medium text-zinc-700 transition hover:border-amber-500/40 hover:text-amber-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
                >
                  {category.label}
                </Link>
              ))}
            </div>

            <Link
              href="/dashboard/owner/new"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            >
              Own equipment? Put it to work
              <ArrowUpRight className="size-4 text-amber-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-amber-400" />
            </Link>
          </motion.div>

          <motion.ul
            {...fadeUp(0.6)}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-zinc-500 dark:text-zinc-400"
          >
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-1.5">
                <Check className="size-3.5 text-amber-500 dark:text-amber-400" />
                {point}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-full min-w-0 sm:max-w-md lg:col-span-5 lg:max-w-none"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 32 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
        >
          <div
            aria-hidden
            className="absolute -inset-3 rounded-[2.5rem] border border-zinc-950/10 dark:border-white/10"
          />
          <div
            aria-hidden
            className="absolute -top-10 -right-10 size-40 rounded-full border border-amber-500/20 dark:border-amber-400/20"
          />

          <div className="group relative overflow-hidden rounded-[2rem] border border-zinc-950/10 bg-zinc-900 shadow-2xl shadow-zinc-950/20 dark:border-white/10 dark:shadow-black/60">
            <div className="relative aspect-[4/3] sm:aspect-[5/4]">
              <Image
                src={BannerImage}
                alt="A yellow excavator parked on a job site"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-zinc-950/5 to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/60 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-zinc-200 uppercase backdrop-blur">
                <span className="size-1.5 rounded-full bg-amber-400" />
                Equipment marketplace
              </div>
            </div>
          </div>

          <motion.div
            className="absolute -bottom-6 -left-4 w-28 -rotate-6 overflow-hidden rounded-2xl border-4 border-[#f6f2e9] shadow-2xl sm:-left-8 sm:w-36 dark:border-zinc-950"
            animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="relative aspect-square">
              <Image
                src={DetailImage}
                alt="An excavator loading a dump truck"
                fill
                sizes="(max-width: 640px) 112px, 144px"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            className="absolute top-6 -right-2 flex items-center gap-2 rounded-full border border-zinc-950/10 bg-white/90 px-3 py-2 text-xs font-semibold text-zinc-900 shadow-xl shadow-zinc-950/10 backdrop-blur sm:-right-6 dark:border-white/15 dark:bg-zinc-950/85 dark:text-white dark:shadow-black/40"
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ShieldCheck className="size-4 text-amber-500 dark:text-amber-400" />
            Verified owners
          </motion.div>

          <motion.div
            className="absolute right-4 -bottom-8 hidden items-center gap-3 rounded-2xl border border-zinc-950/10 bg-white/90 p-3 shadow-xl shadow-zinc-950/10 backdrop-blur sm:flex dark:border-white/15 dark:bg-zinc-950/90 dark:shadow-black/40"
            animate={shouldReduceMotion ? undefined : { y: [0, 7, 0] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-amber-400 text-zinc-950">
              <CalendarDays className="size-4" />
            </span>
            <span>
              <span className="block text-[9px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
                Rent by
              </span>
              <span className="block text-sm font-bold text-zinc-950 dark:text-white">
                Day · Week · Month
              </span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Banner
