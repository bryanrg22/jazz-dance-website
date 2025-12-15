import { Hero } from "@/components/hero"
import { StickyNav } from "@/components/sticky-nav"
import { WhatIsJazzDance } from "@/components/what-is-jazz-dance"
import { MyNewPOV } from "@/components/my-new-pov"
import { CSBridge } from "@/components/cs-bridge"
import { Sources } from "@/components/sources"
import { PrintHandout } from "@/components/print-handout"
import { ScrollProgress } from "@/components/scroll-progress"
import { JazzContextChallenge } from "@/components/jazz-context-challenge"
import { CourseObjectives } from "@/components/course-objectives"

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <StickyNav />
      <main className="min-h-screen">
        <Hero />
        <section id="mini-game" className="py-20 px-4 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Mini-Game: Jazz Context Challenge</h2>
              <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
                A short, scenario-based quiz that reinforces my thesis about jazz dance as improvisation under
                constraints, shaped by context, lineage, and community.
              </p>
            </div>
            <JazzContextChallenge />
          </div>
        </section>
        <WhatIsJazzDance />
        <MyNewPOV />
        <CSBridge />
        <section id="tech-stack" className="py-20 px-4 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">How I Built It (Tech Stack)</h2>
              <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
                This website is built with the tools I use most often in my CS work, which also mirror the course theme
                of improvising inside constraints.
              </p>
            </div>
            <div className="bg-background border rounded-lg p-6 md:p-8 shadow-sm">
              <p className="mb-3 text-sm md:text-base text-muted-foreground">
                This website is built with modern web technologies:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm md:text-base text-muted-foreground">
                <li>
                  <strong>Next.js</strong> (React framework) for the core application
                </li>
                <li>
                  <strong>React</strong> for building interactive components like the mini-game
                </li>
                <li>
                  <strong>TypeScript</strong> for type-safe development
                </li>
                <li>
                  <strong>Tailwind CSS</strong> for styling and responsive design
                </li>
                <li>
                  <strong>shadcn/ui</strong> and <strong>Radix UI primitives</strong> for accessible, composable UI
                  components
                </li>
              </ul>
              <p className="mt-4 text-sm md:text-base text-muted-foreground">
                I built this using my normal web tools because that’s how I think best—and the process itself mirrored
                the course theme: improvising inside constraints.
              </p>
            </div>
          </div>
        </section>
        <CourseObjectives />
        <Sources />
        <PrintHandout />
      </main>
    </>
  )
}
