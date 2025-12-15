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
                Jazz dance is an African diasporic form of movement built on rhythm, improvisation, and social
                connection. It’s not just choreography—it’s a way of communicating identity and community through the
                body. Jazz lives in how dancers respond to music, to each other, and to the space they’re in. The “jazz”
                part is the constant conversation between tradition and invention. <CitationChip citationId="1" />
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Context + Lineage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                In this course, I learned to treat jazz dance as something shaped by history: the transatlantic slave
                trade, survival, community gathering, and the retention/reimagining of African cultural ideas. As jazz
                traveled through time and spaces (social gatherings → clubs → stage/industry), the movement evolved—but
                the stakes stayed: ownership, representation, and the struggle over what counts as “real.”{" "}
                <CitationChip citationId="2" />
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
                  Ring shout / early communal practices — movement as community memory, spirituality, and collective
                  rhythm (not “performance,” but purpose).
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-semibold">Example 2:</p>
                <p className="text-sm text-muted-foreground">
                  Swing as social energy — “swing” isn’t just a beat; it’s social chemistry: how the music brings people
                  together and carries moods/memories.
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
