"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  MapPin,
  PackageOpen,
} from "lucide-react"

import { authClient } from "@/lib/auth-client"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import type { IEquipment } from "@/types/equipmentTypes"

const controlClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm transition-colors hover:border-amber-400/60 hover:text-amber-600 focus-visible:ring-2 focus-visible:ring-amber-400/50 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-35 dark:hover:text-amber-400"

const CarouselControls = () => {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel()

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        className={controlClass}
        aria-label="Previous equipment"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        disabled={!canScrollNext}
        className={controlClass}
        aria-label="Next equipment"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  )
}

const EquipmentCard = ({
  equipment,
  index,
  reduceMotion,
  onView,
}: {
  equipment: IEquipment
  index: number
  reduceMotion: boolean
  onView: (equipmentId?: string) => void
}) => (
  <motion.article
    initial={reduceMotion ? false : { opacity: 0, y: 28 }}
    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, delay: index * 0.06, ease: "easeOut" }}
    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-xl dark:shadow-black/20"
  >
    <div className="relative aspect-4/3 overflow-hidden bg-muted">
      {equipment.image ? (
        <Image
          src={equipment.image}
          alt={equipment.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-muted-foreground">
          <ImageOff className="size-8" />
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-zinc-950/60 via-zinc-950/5 to-transparent" />

      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/55 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-zinc-100 uppercase backdrop-blur">
        <span className="size-1.5 rounded-full bg-amber-400" />
        {equipment.category}
      </span>

      {typeof equipment.availableQuantity === "number" && (
        <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-zinc-950/55 px-2.5 py-1 text-[10px] font-semibold text-white/85 backdrop-blur">
          {equipment.availableQuantity > 0
            ? `${equipment.availableQuantity} available`
            : "Fully booked"}
        </span>
      )}
    </div>

    <div className="flex flex-1 flex-col gap-3 p-5">
      <h3 className="line-clamp-1 text-lg font-bold tracking-tight">
        {equipment.name}
      </h3>

      <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
        {equipment.description}
      </p>

      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <MapPin className="size-4 shrink-0" />
        <span className="line-clamp-1">{equipment.location}</span>
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 border-t border-border/70 pt-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            Rental price
          </p>
          <p className="text-lg font-extrabold tracking-tight">
            ৳ {Number(equipment.rentalPrice).toLocaleString("en-BD")}
            <span className="text-xs font-medium text-muted-foreground">
              {" "}
              / {equipment.rentalType.toLowerCase()}
            </span>
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => onView(equipment._id)}
          className="shrink-0 rounded-full bg-amber-400 font-bold text-zinc-950 hover:bg-amber-300"
        >
          View details
          <ArrowUpRight className="size-3.5" />
        </Button>
      </div>
    </div>
  </motion.article>
)

const FeaturedEquipment = ({
  featuredEquipment,
}: {
  featuredEquipment: IEquipment[]
}) => {
  const router = useRouter()
  const shouldReduceMotion = useReducedMotion() ?? false
  const { data: session, isPending } = authClient.useSession()

  const handleViewDetails = (equipmentId?: string) => {
    if (isPending || !equipmentId) return

    if (!session?.user) {
      router.push(`/sign-in?redirectTo=/all-equipments/${equipmentId}`)
      return
    }

    router.push(`/all-equipments/${equipmentId}`)
  }

  if (featuredEquipment.length === 0) {
    return (
      <section className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-amber-400/15 text-amber-600 dark:text-amber-400">
              <PackageOpen className="size-5" />
            </span>
            <h2 className="text-xl font-bold tracking-tight">
              No equipment listed yet
            </h2>
            <p className="max-w-sm text-sm text-muted-foreground">
              New machines are added every week. Check back soon, or put your
              own gear to work.
            </p>
            <Link
              href="/all-equipments"
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:underline dark:text-amber-400"
            >
              Browse all equipment
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="featured-equipment"
      className="relative isolate overflow-hidden bg-background py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="absolute -top-24 right-0 -z-10 size-72 rounded-full bg-amber-400/10 blur-[110px] dark:bg-amber-400/5"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Carousel opts={{ align: "start" }} className="w-full">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-xl md:max-w-md lg:max-w-xl"
            >
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase dark:text-amber-400">
                <span className="h-px w-8 bg-amber-500/60" />
                Featured fleet
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-5xl">
                Featured{" "}
                <span className="text-amber-500 dark:text-amber-400">
                  equipment
                </span>
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
                Hand-picked machines from verified owners, with transparent
                daily, weekly and monthly rates.
              </p>
            </motion.div>

            <div className="flex shrink-0 items-center justify-between gap-4 md:justify-end">
              <Link
                href="/all-equipments"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400"
              >
                Browse all
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <CarouselControls />
            </div>
          </div>

          <CarouselContent className="mt-8">
            {featuredEquipment.map((equipment, index) => (
              <CarouselItem
                key={equipment._id}
                className="basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <EquipmentCard
                  equipment={equipment}
                  index={index}
                  reduceMotion={shouldReduceMotion}
                  onView={handleViewDetails}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}

export default FeaturedEquipment
