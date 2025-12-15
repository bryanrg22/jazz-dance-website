import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CitationChip } from "@/components/citation-chip"

export function WhatIsJazzDance() {
  return (
    <section id="what-is-jazz" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What is Jazz Dance?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My understanding of definition, context, and lineage
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Definition (In My Words)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Jazz dance is an African scattered form of movement grounded in rhythmic, improvisation, and social
                connection. Not choreography. It is identity and community embodied. Jazz lives in the responsiveness of
                the dancers to the music, to one another, and to the surrounding space. The “Jazz” is in the interplay
                between the old and the new, and how it has evolved as times have passed.{" "}
                <CitationChip citationId="1" />
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Context + Lineage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                During this course, I developed a historical perspective of jazz dance as connected to the transatlantic
                slave trade, survival, communal gathering, and the African cultural ideas reimagining. As jazz moved
                through different locations (social gatherings to clubs to the mainstages/industry), the movement
                changed, but the stakes remained the same: who owns the dance?, who represents the dance?, and what is
                “real”? <CitationChip citationId="2" />
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Examples from Class</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-semibold">Example 1:</p>
                <p className="text-sm text-muted-foreground">
                  Ring Shout / Early Communal Practices — Movement with others as a community, shaping and creating
                  memories, spirituality, and collectively using rhythm. It is not a “performance,” but rather a
                  purposeful movement for a community.
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-semibold">Example 2:</p>
                <p className="text-sm text-muted-foreground">
                  Swing as social energy — “Swing” isn’t just a beat but rather it’s also social chemistry, where we
                  question how music brings people together while carrying moods, memories, and history.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <span className="text-sm text-muted-foreground">Key Terms:</span>
          <Badge variant="outline">Habitus</Badge>
          <Badge variant="outline">Lineage</Badge>
          <Badge variant="outline">Cultural context</Badge>
          <Badge variant="outline">Appropriation vs. appreciation</Badge>
          <Badge variant="outline">Swing (as social feeling)</Badge>
        </div>
      </div>
    </section>
  )
}
