import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const learningObjectives = [
  {
    id: "LO1",
    title: "Critical + creative thinking",
    text:
      "Through written assignments and class discussion you will demonstrate critical and creative thinking skills by utilizing various approaches to viewing, embodying, listening, discussing, and analyzing aesthetics celebrated within social, national and cultural identities.",
  },
  {
    id: "LO2",
    title: "Contextual detail + Habitus",
    text:
      "Through written assignments and class discussion you demonstrate the ability to characterize the process of paying attention to contextual detail in observing and interpreting social meaning when conducting qualitative investigation of Habitus (characteristics, traditions, values, rituals, and representation practiced by individuals, societies and /or ethnic groups)",
  },
  {
    id: "LO3",
    title: "Socio-cultural + socio-political reflection",
    text:
      "Through written assignments and class discussion you demonstrate ability to reflect and identify socio-cultural modalities and socio-political, economy, and environment circumstances through engaged conversations that examine our own social/cultural expressions, values, and differences, in the field of music and dance, and ideas around the quality of life.",
  },
  {
    id: "LO4",
    title: "Synthesis of lived experience",
    text:
      "Finally, through your own creative way synthesize and articulate how this course has shifted, complicated, supported and challenged your own lived experience through concepts on ownership, lineage, American-citizenship, cultural awareness, identity, appreciation, and empathy.",
  },
]

export function CourseObjectives() {
  return (
    <section id="learning-objectives" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Course Learning Objectives</h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
            How this website connects back to the official syllabus learning objectives for DANC-333 (OJD).
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {learningObjectives.map((obj) => (
            <Card key={obj.id} className="h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-base md:text-lg">
                  <span className="font-mono text-xs md:text-sm text-muted-foreground mr-2">{obj.id}</span>
                  {obj.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{obj.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}


