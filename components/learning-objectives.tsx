import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

const objectives = [
  {
    id: "A",
    title: "Critical + Creative Thinking",
    description: "Demonstrated critical and creative thinking about aesthetics and identity in jazz dance",
    how: "I demonstrate this by defining jazz dance in my own words, then using examples from class (ring shout → swing → modern continuum) to show how jazz changes across time while keeping core principles like rhythm and community.",
    evidenceLinks: ["#what-is-jazz", "#my-pov"],
  },
  {
    id: "B",
    title: "Contextual Detail / Habitus",
    description: "Attention to contextual detail and the concept of habitus",
    how: "I demonstrate this by pointing to specific “rules” of the culture (spaces like clubs/communities, call-and-response energy, social function) and explaining how those details change the meaning of movement compared to when it’s staged purely for performance.",
    evidenceLinks: ["#what-is-jazz", "#sources"],
  },
  {
    id: "C",
    title: "Socio-Cultural Context",
    description: "Reflection on socio-cultural, socio-political, economic, and environmental contexts",
    how: "I demonstrate this by connecting jazz dance to power: who gets to claim it, who profits, what gets erased when it becomes commercial/academic, and how identity and race shape what audiences label as “authentic.”",
    evidenceLinks: ["#my-pov", "#sources"],
  },
  {
    id: "D",
    title: "Synthesis + Personal Growth",
    description: "Synthesis of how the course shifted/complicated my lived experience",
    how: "I demonstrate this by bridging jazz dance to my CS mindset: I used to think “structure = correctness,” but now I see that structure can either protect lineage or erase it, depending on whose goals the structure serves.",
    evidenceLinks: ["#my-pov", "#cs-bridge"],
  },
]

export function LearningObjectives() {
  return (
    <section id="learning-objectives" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Learning Objectives → Evidence Map</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            How this project demonstrates the course learning objectives
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {objectives.map((obj) => (
            <Card key={obj.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      Objective {obj.id}
                    </CardTitle>
                    <p className="text-sm font-semibold text-muted-foreground">{obj.title}</p>
                  </div>
                  <Badge variant="secondary" className="whitespace-nowrap">
                    Meets
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed">{obj.description}</p>
                <div className="pt-2 border-t border-border">
                  <p className="text-sm font-semibold mb-2">How I demonstrate it:</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{obj.how}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="text-xs text-muted-foreground">Evidence:</span>
                  {obj.evidenceLinks.map((link) => (
                    <a key={link} href={link} className="text-xs underline hover:text-primary transition-colors">
                      {link}
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
