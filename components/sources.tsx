import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// Define your sources here
export const sources = [
  {
    id: "1",
    title: "Swing Music and Meaning (video/lecture)",
    author: "Wynton Marsalis",
    type: "Video / Class Unit",
    week: "Week 13",
    howUsed:
      "Used in “What is Jazz Dance?” and “My New POV” to frame swing as a social force that creates memory, mood, and togetherness—not just a musical technique.",
  },
  {
    id: "2",
    title: "Steppin’ out of Whiteness (pp. 1–36)",
    author: "Black Hawk Hancock",
    type: "Reading",
    week: "Week 14",
    howUsed:
      "Used in “My New POV” to think about race, cultural labor, and what it means to step outside of fixed identity categories in dance spaces.",
  },
  {
    id: "3",
    title: "Life is a Rhythm (Rhythm and Representation unit)",
    author: "Course notes / class materials",
    type: "Class Notes",
    week: "Week 2–3",
    howUsed:
      "Used to connect rhythm to lived experience—how music and dance reflect people, place, and social circumstances, which supports my definition of jazz as context-dependent.",
  },
  {
    id: "4",
    title: "The Jazz Dance Continuum (Part 1) + “So, what is Jazz Dance?” discussion",
    author: "Course unit (Week 14–15 materials)",
    type: "Class Unit",
    week: "Week 14–15",
    howUsed:
      "Used to support the idea that jazz is not one fixed look, and to push my question about how we define jazz without centering a colonized definition of “authenticity.”",
  },
]

export function Sources() {
  return (
    <section id="sources" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Sources / Works Cited</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Course materials referenced throughout this project
          </p>
          <p className="text-sm text-muted-foreground mt-2 italic">
            All sources are course materials from DANC-333 (OJD)
          </p>
        </div>

        <div className="space-y-6">
          {sources.map((source, index) => (
            <Card key={source.id} id={`citation-${source.id}`} className="scroll-mt-24">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Badge variant="outline" className="shrink-0 mt-1">
                    [{source.id}]
                  </Badge>
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{source.title}</CardTitle>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                      <span>{source.author}</span>
                      <Separator orientation="vertical" className="h-4" />
                      <Badge variant="secondary" className="text-xs">
                        {source.type}
                      </Badge>
                      <span>{source.week}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">
                  <strong className="text-foreground">How I used it:</strong> {source.howUsed}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-muted/50">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground text-center">
              Look for citation chips like{" "}
              <Badge variant="outline" className="text-xs mx-1">
                [1]
              </Badge>{" "}
              throughout the website—click them to see the full citation.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
