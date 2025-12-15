import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

const objectives = [
  {
    id: "A",
    title: "Critical + Creative Thinking",
    description: "Demonstrated critical and creative thinking about aesthetics and identity in jazz dance",
    how: "I will show critical and creative thinking skills through the use of written assignments and classroom discussions by employing different strategies to view, embody, listen to, discuss and analyze the various forms of aesthetics that are celebrated and their social, national and cultural identities.",
    evidenceLinks: ["#what-is-jazz", "#my-pov"],
  },
  {
    id: "B",
    title: "Contextual Detail / Habitus",
    description: "Attention to contextual detail and the concept of habitus",
    how: "Through written assignments and class discussions, I will show understanding of how to contextualize paying attention to detail and to observe the social meaning, when doing qualitative research of Habitus (the traits, customs, values, traditions and representations performed by an individual, society and/or ethnic group).",
    evidenceLinks: ["#what-is-jazz", "#sources"],
  },
  {
    id: "C",
    title: "Socio-Cultural Context",
    description: "Reflection on socio-cultural, socio-political, economic, and environmental contexts",
    how: "Through written assignments and class discussions, you demonstrate the ability to reflect, identify socio-cultural modalities, and socio-political, economic, and environmental contexts of the conversations that examine our social and cultural expressions, values, and differences, particularly within music and dance, and the socio-political aspects of life.",
    evidenceLinks: ["#my-pov", "#sources"],
  },
  {
    id: "D",
    title: "Synthesis + Personal Growth",
    description: "Synthesis of how the course shifted/complicated my lived experience",
    how: "Finally, through my own invention of creative processes, the course content will be articulated and synthesized to demonstrate concepts revolving ownership, lineage, American-citizenship, cultural awareness, identity, appreciation, and empathy.",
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
