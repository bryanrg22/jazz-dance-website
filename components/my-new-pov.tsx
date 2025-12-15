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
                My new POV is that jazz dance is basically a blueprint for being human: you don’t get freedom by having
                zero constraints—you get it by learning the right constraints and then playing inside them with
                intention. Jazz dance means I’m responsible for context: I can’t separate movement from the people and
                communities it came from. So now, when I watch or practice jazz, I’m not just asking “is it good?”—I’m
                asking “what is it doing, who is it for, and who is it leaving out?” <CitationChip citationId="1" />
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
                    When we discussed rhythm as more than music—as a reflection of people, place, and lived
                    experience—it changed how I define “skill.”
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold shrink-0">→</span>
                  <span className="leading-relaxed">
                    The swing unit reframed jazz as something that builds “us,” not just individual talent—music as
                    social glue, not background sound. <CitationChip citationId="2" />
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold shrink-0">→</span>
                  <span className="leading-relaxed">
                    Reading about “stepping out of whiteness” pushed me to think about jazz spaces as cultural labor—and
                    to notice how race and identity shape what gets respected or dismissed.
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
                The tension I still sit with: the more jazz gets polished for industry or academics, the easier it is to
                lose the emotional roots and social purpose—like it becomes “precise” but less alive. At the same time,
                preservation and teaching matter, so the real question is how to teach without flattening.{" "}
                <CitationChip citationId="3" />
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/30">
            <CardHeader>
              <CardTitle className="text-xl">So What? (How This Changes Me)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed">
                This changes how I move through everything else, including tech. In CS, I build systems that shape human
                behavior—so now I want to design with the same questions we used in class: whose narrative is present,
                what gestures mean, and whose interests are being preserved. If jazz dance is a living system, then the
                goal isn’t to freeze it—it’s to keep it connected to its people while still letting it evolve.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
