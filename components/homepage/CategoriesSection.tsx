"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

export interface IEquipmentCategory {
  id: string
  name: string
  slug: string
  description: string
  image: string
}

export const equipmentCategories: IEquipmentCategory[] = [
  {
    id: "cat-001",
    name: "Construction Equipment",
    slug: "construction",
    description: "Heavy machinery for construction and building projects.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-002",
    name: "Photography Equipment",
    slug: "photography",
    description: "Professional cameras, lenses, and photography gear.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-003",
    name: "Vehicles & Transportation",
    slug: "vehicles",
    description: "Reliable vehicles for transportation and logistics.",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-004",
    name: "Agriculture Equipment",
    slug: "agriculture",
    description: "Modern farming machinery for agricultural work.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-005",
    name: "Electronics",
    slug: "electronics",
    description: "Electronic devices for work and productivity.",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cat-006",
    name: "Event Equipment",
    slug: "event",
    description: "Everything you need for successful events and occasions.",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80",
  },
]

const CategoriesSection = () => {
  const shouldReduceMotion = useReducedMotion() ?? false

  return (
    <section
      id="categories"
      className="relative isolate overflow-hidden border-t border-border/60 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="absolute bottom-0 -left-24 -z-10 size-80 rounded-full bg-amber-400/10 blur-[120px] dark:bg-amber-400/5"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-xl md:max-w-md lg:max-w-xl"
          >
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase dark:text-amber-400">
              <span className="h-px w-8 bg-amber-500/60" />
              Browse by category
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Every job.{" "}
              <span className="text-amber-500 dark:text-amber-400">
                Every category.
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
              From excavators to event rigs — find the right equipment for the
              work in front of you.
            </p>
          </motion.div>

          <Link
            href="/all-equipments"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
          >
            View all equipment
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-3">
          {equipmentCategories.map((category, index) => {
            const isFeature = index === 0

            return (
              <motion.div
                key={category.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={
                  shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
                className={cn(
                  "group relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto",
                  isFeature && "sm:col-span-2 lg:row-span-2",
                  index === equipmentCategories.length - 1 &&
                    "sm:col-span-2 sm:aspect-[21/9] lg:col-span-1"
                )}
              >
                <Link
                  href={`/all-equipments?category=${encodeURIComponent(category.name)}`}
                  className="relative flex h-full w-full overflow-hidden rounded-2xl border border-border bg-zinc-900 focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes={
                      isFeature
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-zinc-950/5" />
                  <div className="absolute inset-0 bg-amber-400/0 mix-blend-overlay transition-colors duration-500 group-hover:bg-amber-400/10" />

                  <span className="absolute top-5 left-5 rounded-full border border-white/20 bg-zinc-950/35 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-white/80 backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition-colors duration-300 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-zinc-950">
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5 sm:p-6">
                    <h3
                      className={cn(
                        "font-black tracking-tight text-balance text-white",
                        isFeature
                          ? "text-2xl sm:text-3xl lg:text-4xl"
                          : "text-xl sm:text-2xl"
                      )}
                    >
                      {category.name}
                    </h3>
                    <p
                      className={cn(
                        "line-clamp-2 text-sm leading-6 text-zinc-300",
                        isFeature ? "max-w-md" : "max-w-xs"
                      )}
                    >
                      {category.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategoriesSection
