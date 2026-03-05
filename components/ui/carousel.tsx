"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type CarouselContextValue = {
  viewportRef: React.RefObject<HTMLDivElement | null>
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error("useCarousel must be used within <Carousel>")
  }
  return context
}

function Carousel({ className, children, ...props }: React.ComponentProps<"div">) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  return (
    <CarouselContext.Provider value={{ viewportRef }}>
      <div data-slot="carousel" className={cn("relative", className)} {...props}>
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { viewportRef } = useCarousel()
  return (
    <div ref={viewportRef} data-slot="carousel-content" className={cn("flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden", className)} {...props} />
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="carousel-item" className={cn("min-w-0 shrink-0 basis-full snap-start", className)} {...props} />
}

function CarouselPrevious({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { viewportRef } = useCarousel()
  return (
    <Button
      type="button"
      variant="outline"
      size="icon-sm"
      className={cn("absolute top-1/2 left-2 z-10 -translate-y-1/2", className)}
      onClick={() => viewportRef.current?.scrollBy({ left: -viewportRef.current.clientWidth, behavior: "smooth" })}
      {...props}
    >
      <ChevronLeft className="size-4" />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { viewportRef } = useCarousel()
  return (
    <Button
      type="button"
      variant="outline"
      size="icon-sm"
      className={cn("absolute top-1/2 right-2 z-10 -translate-y-1/2", className)}
      onClick={() => viewportRef.current?.scrollBy({ left: viewportRef.current.clientWidth, behavior: "smooth" })}
      {...props}
    >
      <ChevronRight className="size-4" />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext }
