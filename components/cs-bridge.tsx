"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Code2 } from "lucide-react"

export function CSBridge() {
  const [constraintLevel, setConstraintLevel] = useState([50])

  const getLabel = (value: number) => {
    if (value < 30) return "Too Random"
    if (value > 70) return "Too Rigid"
    return "Balanced"
  }

  const getExplanation = (value: number) => {
    if (value < 30) {
      return "Without enough constraints, there's no structure—just chaos. In jazz, you need the rules to break them meaningfully. In code, you need architecture to build innovation on."
    }
    if (value > 70) {
      return "Too many constraints kill creativity. Jazz becomes mechanical. Code becomes brittle. The sweet spot is having just enough structure to enable expression, not stifle it."
    }
    return "This is where magic happens: enough structure to provide coherence, enough freedom to allow creativity. Jazz thrives here. So does great software design."
  }

  const getCSParallel = (value: number) => {
    if (value < 30) {
      return "Like coding without types, tests, or architecture—technically possible, but you end up with spaghetti code that no one can maintain or understand."
    }
    if (value > 70) {
      return "Like over-engineered software with excessive abstraction layers, rigid design patterns, and premature optimization—technically correct but impossible to adapt or evolve."
    }
    return "Like well-designed APIs: clear contracts that enable flexibility. RESTful principles, modular architecture, design systems—they create boundaries that actually increase creative possibilities."
  }

  return (
    <section id="cs-bridge" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="text-sm px-4 py-1">
              <Code2 className="h-4 w-4 mr-1" />
              CS Major Connection
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Computer Science and Jazz</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Understanding jazz dance through a computer science lens—without reducing it to math
          </p>
        </div>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <p className="leading-relaxed text-muted-foreground">
              As a CS major, I found myself naturally looking for patterns and systems. But jazz dance taught me that{" "}
              <strong className="text-foreground">
                not everything worth understanding can be reduced to algorithms
              </strong>
              . Context matters. Lineage matters. The bodies doing the dancing matter. That said, thinking about jazz as
              a <em>system of improvisation under constraints</em> helped me grasp something fundamental about both
              disciplines: the relationship between structure and freedom.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Interactive: Improvisation Under Constraints</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">
              Explore how the balance between structure and freedom affects creative systems
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold">Constraint Level:</span>
                <Badge variant={getLabel(constraintLevel[0]) === "Balanced" ? "default" : "secondary"}>
                  {getLabel(constraintLevel[0])}
                </Badge>
              </div>
              <Slider
                value={constraintLevel}
                onValueChange={setConstraintLevel}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>No Structure</span>
                <span>Perfect Balance</span>
                <span>All Rules</span>
              </div>
            </div>

            <Card className="bg-accent/50">
              <CardHeader>
                <CardTitle className="text-base">What This Means for Jazz</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{getExplanation(constraintLevel[0])}</p>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Code2 className="h-4 w-4" />
                  CS Parallel
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{getCSParallel(constraintLevel[0])}</p>
              </CardContent>
            </Card>

            <div className="pt-4 border-t border-border">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Key insight:</strong> In computer science, constraints look like
                specs, APIs, tests, and rules—but they’re what make safe creativity possible. Jazz showed me that
                constraints aren’t neutral: they’re cultural, historical, and human, and they can either protect lineage
                or erase it. Connecting CS and jazz made me realize that good systems (in code or in culture) don’t just
                optimize outcomes—they also protect meaning.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
