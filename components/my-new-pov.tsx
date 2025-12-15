import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb } from "lucide-react"
import { CitationChip } from "@/components/citation-chip"

export function MyNewPOV() {
  return (
    <section id="my-pov" className="py-20 px-4 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Badge variant="default" className="text-sm px-4 py-1">
              <Lightbulb className="h-4 w-4 mr-1" />
              New POV
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Jazz Dance Means to Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My transformed perspective and why I believe it now
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">My POV (Claim)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed">
                I have realized that jazz dance, in essence, functions as an illustration of what it is to be human: true
                autonomy/freedom is achieved not by having no restrictions, but by acquiring the appropriate
                restrictions and subsequently working within them purposefully. Jazz dance signifies to the dancer that
                they are responsible for the history and movement that comes with jazz. It is not possible to separate
                the movement from the people and the communities it originated from. So, as I practice and observe jazz,
                I have to think “what is it doing, who is it for, and who is it leaving out?” instead of “is it good?”{" "}
                <CitationChip citationId="1" />
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Why I Believe It Now</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Course moments that shaped this perspective:</p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-primary font-semibold shrink-0">→</span>
                  <span className="leading-relaxed">
                    The conversations about all the other meanings of rhythm and how reflecting on other people, places
                    and lived experience, changed how I think about skill.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold shrink-0">→</span>
                  <span className="leading-relaxed">
                    During the swing unit, reframing Jazz as something that builds “us” rather than individual talent,
                    as music being social glue rather than background closure. <CitationChip citationId="2" />
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold shrink-0">→</span>
                  <span className="leading-relaxed">
                    Thinking about “stepping out of whiteness” made me think about jazz spaces as cultural labor and
                    made me aware of how race and identity forge what gets acknowledged or ignored.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Counterpoint / Complication</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed">
                From my understanding, as Jazz music composition moves further away from its emotional roots and social
                purpose, and becomes more finely crafted, it becomes less “Jazz.” I know that there is an importance to
                preservation, so my challenge becomes: to teach how to preserve the depth of jazz history without
                flattening it. <CitationChip citationId="3" />
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/30">
            <CardHeader>
              <CardTitle className="text-xl">So What? (How This Changes Me)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed">
                This course and my understanding of how Jazz came to be also changes how I approach the rest of the
                world, including tech. In Comp Science, I build systems that manipulate human behavior, and now I want
                to design around the questions from class: Whose story do we have (whose is it?); What are the
                significant gestures? What interests are being kept? If jazz dance is a living system, the goal is not
                to freeze it but rather to keep alive in relationship with people and to continue evolving.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
