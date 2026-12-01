"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, ImageOff, MapPin } from "lucide-react"

import type { IEquipment } from "@/types/equipmentTypes"

const RecentlyAddedGrid = ({ equipment }: { equipment: IEquipment[] }) => {
  const shouldReduceMotion = useReducedMotion() ?? false

  return (
    <section
      id="recently-added"
      className="relative isolate overflow-hidden border-t border-border/60 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="absolute -right-24 bottom-0 -z-10 size-80 rounded-full bg-amber-400/10 blur-[120px] dark:bg-amber-400/5"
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
              Fresh arrivals
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Just landed on{" "}
              <span className="text-amber-500 dark:text-amber-400">
                the lot.
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
              The newest machines from verified owners — ready to book before
              they are gone.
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

        {equipment.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-muted/30 px-6 py-14 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-amber-400/15 text-amber-600 dark:text-amber-400">
              <ImageOff className="size-5" />
            </span>
            <p className="text-base font-bold tracking-tight">
              Nothing new on the lot yet
            </p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Fresh equipment is added every week. Check back soon or browse the
              full collection.
            </p>
            <Link
              href="/all-equipments"
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:underline dark:text-amber-400"
            >
              Browse all equipment
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {equipment.map((item, index) => (
              <motion.div
                key={item._id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={
                  shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.07,
                  ease: "easeOut",
                }}
                className="h-full"
              >
                <Link
                  href={`/all-equipments/${item._id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none dark:shadow-black/20"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-muted-foreground">
                        <ImageOff className="size-8" />
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/55 via-zinc-950/5 to-transparent" />

                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/55 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-zinc-100 uppercase backdrop-blur">
                      <span className="size-1.5 rounded-full bg-amber-400" />
                      {item.category}
                    </span>

                    <span className="absolute bottom-3 left-3 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-black tracking-wider text-zinc-950 uppercase">
                      New
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h3 className="line-clamp-2 text-lg font-bold tracking-tight">
                      {item.name}
                    </h3>

                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="size-4 shrink-0" />
                      <span className="line-clamp-1">{item.location}</span>
                    </p>

                    <div className="mt-auto flex items-end justify-between gap-3 border-t border-border/70 pt-4">
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                          Rental price
                        </p>
                        <p className="text-lg font-extrabold tracking-tight">
                          ৳ {Number(item.rentalPrice).toLocaleString("en-BD")}
                          <span className="text-xs font-medium text-muted-foreground">
                            {" "}
                            / {item.rentalType.toLowerCase()}
                          </span>
                        </p>
                      </div>

                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-zinc-950">
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default RecentlyAddedGrid
