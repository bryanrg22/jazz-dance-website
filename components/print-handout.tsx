"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Printer } from "lucide-react"
import Image from "next/image"

export function PrintHandout() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">1-Page Handout</h2>
          <p className="text-muted-foreground">Print-friendly project summary</p>
        </div>

        <Card className="print:shadow-none print:border-2">
          <CardContent className="p-6 md:p-8 space-y-6 print:space-y-5">
            <div className="text-center space-y-2 print:space-y-1">
              <h1 className="text-2xl md:text-3xl font-bold leading-tight">
                Jazz Dance as a Social Algorithm: Improvisation Under Constraints
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">OJD Final Project</p>
              <p className="font-semibold text-sm md:text-base">Bryan Ramirez-Gonzalez</p>
              <p className="text-xs md:text-sm text-muted-foreground">USC Kaufman • DANC-333</p>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-semibold text-lg">Central Thesis</h3>
              <p className="text-sm leading-relaxed">
                <strong>Theme:</strong> Constraints create freedom
              </p>
              <p className="text-sm leading-relaxed">
                <strong>Thesis:</strong> Jazz dance is improvisation inside real cultural constraints (rhythm, community,
                lineage). It’s a living system that carries history while making room for new identity; “what makes jazz
                jazz” is context, ownership, and whose narrative is preserved—the same mindset I use in CS when building
                systems that balance structure and creativity.
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-semibold text-lg">What I Learned</h3>
              <p className="text-sm leading-relaxed">
                Jazz dance meaning depends on context and habitus—not just technique. Lineage, community, and power
                dynamics shape who gets to define “authentic” jazz and whose stories are preserved. Thinking of jazz as
                improvisation under constraints mirrors how I build in CS: good systems protect meaning while enabling
                creativity.
              </p>
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-6 print:gap-4">
              <div className="space-y-2 flex-1">
                <h3 className="font-semibold">Visit the Full Project</h3>
                <p className="text-sm text-muted-foreground font-mono">
                  https://jazz-dance-website-j8y1ocdpm-bryanrg22s-projects.vercel.app
                </p>
              </div>
              <figure className="w-28 h-28 md:w-32 md:h-32 border-2 border-border rounded-lg flex items-center justify-center bg-white print:border-solid overflow-hidden">
                <Image
                  src="/qr_code.png"
                  alt="QR code linking to my OJD final project website"
                  width={128}
                  height={128}
                  className="w-full h-full object-contain"
                  priority
                />
              </figure>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6 print:hidden">
          <Button onClick={handlePrint} size="lg">
            <Printer className="mr-2 h-4 w-4" />
            Print Handout
          </Button>
        </div>
      </div>
    </section>
  )
}
