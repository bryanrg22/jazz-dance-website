import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function ProjectWriteUp() {
  return (
    <section id="project-writeup" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Project Write-Up</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            About this website and how it meets the final project requirements
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="what">
            <AccordionTrigger className="text-lg font-semibold">What This Website Is</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              This project is a website that argues jazz dance works like a living system: it preserves lineage through
              cultural constraints while still creating space for improvisation and identity. The site walks through my
              definition of jazz, the historical and social context that gives it meaning, and the new POV I gained this
              semester. My goal is to show that jazz isn’t only something you watch—it’s a way of thinking about
              community, ownership, and what it means to be human.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="why">
            <AccordionTrigger className="text-lg font-semibold">Why I Chose a Website Format</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              I chose a website because it lets me organize ideas clearly while adding a “CS lens” that matches my major
              through structured sections, interactive-feeling flow, and built-in citations. It’s a non-traditional
              format, but it still functions like an argument you can navigate.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="objectives">
            <AccordionTrigger className="text-lg font-semibold">
              How It Demonstrates the Learning Objectives
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              The Hero and thesis set the central theme and my argument. The Learning Objectives section shows exactly
              how each part of the site maps to course goals. “What is Jazz Dance?” answers the definition and lineage
              questions with concrete examples, while “My New POV” explains how the course shifted me using course
              themes and critical questions. The CS Bridge section provides transferable knowledge into my major and
              future work.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="sources">
            <AccordionTrigger className="text-lg font-semibold">Where the Course Sources Appear</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              I use course sources as anchors: each one supports a specific claim on the site about rhythm, history,
              swing as social meaning, and race and cultural labor. The Sources page works like a mini “Works Cited +
              how I used it,” so the viewer can see what influenced each section. The clickable citation chips throughout
              the site link those ideas directly to their sources.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="tech">
            <AccordionTrigger className="text-lg font-semibold">How I Built It (Tech Stack)</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              <p className="mb-2">This website is built with modern web technologies:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <strong>Next.js</strong> (React framework) for the core application
                </li>
                <li>
                  <strong>Tailwind CSS</strong> for styling and responsive design
                </li>
                <li>
                  <strong>shadcn/ui</strong> for accessible, composable UI components
                </li>
                <li>
                  <strong>TypeScript</strong> for type-safe development
                </li>
              </ul>
              <p className="mt-2">
                I built this using my normal web tools because that’s how I think best—and the process itself mirrored
                the course theme: improvising inside constraints.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
