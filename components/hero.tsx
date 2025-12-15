"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="container max-w-5xl">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
              Jazz Dance as a Social Algorithm: Improvisation Under Constraints
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              OJD Final Project Website • USC Kaufman DANC-333
            </p>
            <p className="text-lg text-muted-foreground">by Bryan Ramirez-Gonzalez</p>
          </div>

          <Card className="bg-accent/50 border-2 border-primary/20">
            <CardContent className="p-8 space-y-4">
              <h2 className="text-2xl font-semibold">Central Thesis</h2>
              <div className="space-y-3 text-left">
                <p className="text-lg">
                  <span className="font-semibold text-primary">Theme:</span> Constraints create freedom
                </p>
                <p className="text-base leading-relaxed">
                  <span className="font-semibold text-primary">Thesis:</span> By analyzing Jazz dance performance as
                  bounded by culture (rhythm, community, and lineage), jazz is not a fixed style but rather a dynamic
                  system of communicating historical expressions and involving new identities. This is the reason “what
                  makes jazz jazz” not just simply steps, but also the context, the ownership, the narrative that is
                  being preserved still to this day. This is the same thought process I utilize in computer science when
                  I create systems that require the utmost balance between order and creativity.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <Button
              size="lg"
              onClick={() => document.querySelector("#learning-objectives")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore What I Learned
              <ArrowDown className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.querySelector("#cs-bridge")?.scrollIntoView({ behavior: "smooth" })}
            >
              See My CS Bridge
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.querySelector("#sources")?.scrollIntoView({ behavior: "smooth" })}
            >
              Sources
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
