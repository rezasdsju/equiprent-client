"use client"

import { motion, useReducedMotion } from "framer-motion"
import { BadgeCheck, Quote, Star } from "lucide-react"

export interface ICustomerReview {
  id: string
  name: string
  rating: number
  comment: string
}

export const customerReviews: ICustomerReview[] = [
  {
    id: "review-001",
    name: "Rahim Ahmed",
    rating: 5,
    comment:
      "Great service! I rented an excavator at an affordable price. The booking process was very easy.",
  },
  {
    id: "review-002",
    name: "Nusrat Jahan",
    rating: 4,
    comment:
      "Found the camera equipment I needed for my photography project. Highly recommended!",
  },
  {
    id: "review-003",
    name: "Tanvir Hasan",
    rating: 5,
    comment:
      "The equipment owner was very helpful and the rental process was smooth. I had a great experience.",
  },
  {
    id: "review-004",
    name: "Sadia Islam",
    rating: 5,
    comment:
      "Secure payment and flexible rental duration made everything convenient. I will definitely use EquipRent again.",
  },
]

const averageRating = customerReviews.length
  ? customerReviews.reduce((total, review) => total + review.rating, 0) /
    customerReviews.length
  : 0

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

const CustomerReviews = () => {
  const shouldReduceMotion = useReducedMotion() ?? false

  return (
    <section
      id="reviews"
      className="relative isolate overflow-hidden border-t border-border/60 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="absolute -top-24 left-0 -z-10 size-72 rounded-full bg-amber-400/10 blur-[110px] dark:bg-amber-400/5"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-xl md:max-w-md lg:max-w-xl"
          >
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase dark:text-amber-400">
              <span className="h-px w-8 bg-amber-500/60" />
              Customer reviews
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Renters{" "}
              <span className="text-amber-500 dark:text-amber-400">
                say it best.
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
              Real feedback from people who booked machines through EquipRent.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="flex shrink-0 items-center gap-4 self-start rounded-2xl border border-border bg-card px-5 py-4 shadow-sm md:self-auto dark:shadow-black/20"
          >
            <span className="text-4xl font-black tracking-tight">
              {averageRating.toFixed(1)}
            </span>

            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Average from {customerReviews.length} reviews
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {customerReviews.map((review, index) => (
            <motion.figure
              key={review.id}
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
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:shadow-xl dark:shadow-black/20"
            >
              <Quote
                aria-hidden
                className="absolute top-5 right-5 size-9 text-amber-400/15 transition-colors duration-300 group-hover:text-amber-400/25"
              />

              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className={
                      starIndex < review.rating
                        ? "size-4 fill-amber-400 text-amber-400"
                        : "size-4 text-muted-foreground/30"
                    }
                  />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-[15px] leading-7 text-foreground/80">
                &quot;{review.comment}&quot;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-border/70 pt-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-sm font-black text-amber-700 dark:text-amber-400">
                  {getInitials(review.name)}
                </span>

                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold tracking-tight">
                    {review.name}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    EquipRent customer
                  </span>
                </span>

                <BadgeCheck
                  aria-label="Verified rental"
                  className="ml-auto size-4 shrink-0 text-amber-500 dark:text-amber-400"
                />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CustomerReviews
