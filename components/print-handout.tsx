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
    <section className="py-20 px-4 bg-muted/30 print:py-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 print:hidden">
          <h2 className="text-3xl font-bold mb-2">1-Page Handout</h2>
          <p className="text-muted-foreground">Print-friendly project summary</p>
        </div>

        <Card className="print:shadow-none print:border-2">
          <CardContent className="p-6 md:p-8 space-y-6 print:p-4 print:space-y-4">
            <div className="text-center space-y-2 print:space-y-1">
              <h1 className="text-2xl md:text-3xl font-bold leading-tight print:text-xl print:leading-snug">
                Jazz Dance as a Social Algorithm: Improvisation Under Constraints
              </h1>
              <p className="text-base md:text-lg text-muted-foreground print:text-sm">OJD Final Project</p>
              <p className="font-semibold text-sm md:text-base print:text-xs">Bryan Ramirez-Gonzalez</p>
              <p className="text-xs md:text-sm text-muted-foreground print:text-[11px]">USC Kaufman • DANC-333</p>
            </div>

            <Separator />

            <div className="space-y-2">
              <h3 className="font-semibold text-lg print:text-base">What this project is</h3>
              <p className="text-sm leading-relaxed print:text-xs print:leading-snug">
                This final is an interactive website that presents my learning from DANC-333 as a structured “digital
                exhibit.” It combines written reflection with interactive components (a scenario-based mini-game and a
                constraint slider) to show how jazz dance meaning depends on context, lineage, and community—and how
                that maps to how I design systems in computer science.
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-semibold text-lg print:text-base">Central Thesis</h3>
              <p className="text-sm leading-relaxed print:text-xs print:leading-snug">
                <strong>Theme:</strong> Constraints create freedom
              </p>
              <p className="text-sm leading-relaxed print:text-xs print:leading-snug">
                <strong>Thesis:</strong> By analyzing Jazz dance performance as bounded by culture (rhythm, community,
                and lineage), jazz is not a fixed style but rather a dynamic system of communicating historical
                expressions and involving new identities. This is the reason “what makes jazz jazz” not just simply
                steps, but also the context, the ownership, the narrative that is being preserved still to this day.
                This is the same thought process I utilize in computer science when I create systems that require the
                utmost balance between order and creativity.
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-semibold text-lg print:text-base">What I Learned</h3>
              <p className="text-sm leading-relaxed print:text-xs print:leading-snug">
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
                <p className="text-sm text-muted-foreground font-mono print:text-xs">
                  https://jazz-dance-website-j8y1ocdpm-bryanrg22s-projects.vercel.app
                </p>
              </div>
              <figure className="w-28 h-28 md:w-32 md:h-32 border-2 border-border rounded-lg flex items-center justify-center bg-white print:border-solid print:w-24 print:h-24 overflow-hidden">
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
