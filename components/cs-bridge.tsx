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
      return "Too few constraints means there is no structure to the performance, and every section will play chaos. In Jazz, to break the rules, you have to establish some first. In code, you need to establish a system design first in order to build layered innovative project."
    }
    if (value > 70) {
      return "Too many boundaries become counter productive to the whole goal of jazz. The performance becomes mechanical, and coding becomes brittle. The sweet spot is having just enough boundaries to enable extreme levels of expression."
    }
    return "This is the sweet spot where the most interesting things happen. Enough boundaries to maintain coherence and enough freedom to allow for creativity. Great software design and jazz both thrive here."
  }

  const getCSParallel = (value: number) => {
    if (value < 30) {
      return "Like coding without any type, test, or architecture. Technically possible, but the code will be a tangled mess that is impossible to maintain, let alone for anyone to understand or enjoy working with."
    }
    if (value > 70) {
      return "Over-engineered software with too many layers can create rigid design patterns, and premature optimization. While this is the correct technical approach, it makes it impossible to adapt or evolve or innovate!"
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
              As a CS major who has practiced pattern and system recognition, Jazz has taught me that not all systems
              worth understanding can be simplified to simple algorithms (set of instructions). Jazz taught me that
              context is important. Lineage is important. And so are the people that are engaged in the dance. With that
              in mind, jazz as a system of improvisation under constraints taught me something important about both
              disciplines: the balance between structure and freedom.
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
                <strong className="text-foreground">Key insight:</strong> Every specification, API, test, and rule in
                computer science functions as a constraint, and while they may seem to inhibit freedom, they actually
                protect the type of creativity that is only safe to explore within certain boundaries. The insight I
                gained in Computer Science and Jazz is that good systems, whether coded or cultural, are not only about
                optimizing positive outcomes, but also about preserving the valuable outcomes.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
