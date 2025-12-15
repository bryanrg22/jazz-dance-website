"use client"

import { useMemo, useState } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export type JazzQuestion = {
  id: string
  scenario: string
  choices: [string, string, string]
  correctIndex: 0 | 1 | 2
  explanation: string
  citationLabel: string
}

const jazzQuestions: JazzQuestion[] = [
  {
    id: "q1-habitus",
    scenario:
      "You see the same movement phrase performed in two places: (1) a social/community space and (2) a polished stage setting. What’s the most course-aligned way to interpret the meaning of the dance?",
    choices: [
      "Judge it only by technical precision and clean lines—context doesn’t matter.",
      "Pay attention to contextual detail (habitus): traditions, values, rituals, and representation shape social meaning.",
      "Only the tempo of the music determines what the movement means.",
    ],
    correctIndex: 1,
    explanation:
      "The course emphasizes interpreting social meaning through contextual detail and habitus (what a community practices and values), not just technique in isolation.",
    citationLabel: "SYL-LO2 (Habitus / Context)",
  },
  {
    id: "q2-critical-questions",
    scenario:
      "A studio advertises an “authentic jazz dance” class, but the promo video never credits communities/lineages and only highlights branding. What’s the best first critical-thinking question to ask?",
    choices: [
      "Which clip is getting the most likes and shares?",
      "Whose narrative is present, what do the gestures mean, and whose interests are being represented or preserved?",
      "Is the lighting and camera quality professional enough?",
    ],
    correctIndex: 1,
    explanation:
      "Your syllabus gives specific critical-thinking prompts: ask about narrative, meaning of gestures, intentions, and whose interests are preserved.",
    citationLabel: "SYL-CT (Critical Thinking Questions)",
  },
  {
    id: "q3-swing-meaning",
    scenario:
      "After dancing to swing, you notice the room feels more connected—people are smiling, responding to each other, and remembering things through the music. Which statement best matches the course framing of swing?",
    choices: [
      "Swing is just a faster tempo—nothing more.",
      "Swing can function as a social force that brings people together and evokes moods and memories.",
      "Swing is only about individual virtuosity and showing off.",
    ],
    correctIndex: 1,
    explanation:
      "Week 13 frames swing through social/political structures and highlights music’s power to connect people and evoke mood/memory.",
    citationLabel: "SYL-W13 (Swing Music & Meaning)",
  },
  {
    id: "q4-harlem-migration",
    scenario:
      "You’re comparing poetry, music, dance, and visual art from the Harlem Renaissance era. What’s the course-aligned goal of that comparison?",
    choices: [
      "Memorize dates and names without interpreting the art itself.",
      "Connect artistic expressions to the spirit of the Harlem Renaissance, including how gestures/music/movement migrate as survival through social and economic unrest.",
      "Ignore art and focus only on census numbers.",
    ],
    correctIndex: 1,
    explanation:
      "The syllabus objective emphasizes connecting artistic expression to the Harlem Renaissance and how migrating gestures/music/movement function as survival and transition.",
    citationLabel: "SYL-HR (Harlem Renaissance / Migration)",
  },
  {
    id: "q5-steppin-whiteness",
    scenario:
      "Someone argues: “Race doesn’t really matter in stepping—it’s just dance.” Which response best matches the syllabus framing of the Week 14 reading?",
    choices: [
      "Fieldwork suggests stepping can open anti-essentialist ways of thinking about race and anti-racist politics rooted in cultural labor.",
      "Race categories are fixed, so dance spaces can’t change how we think about identity.",
      "Only the most technically difficult steps matter; social meaning is irrelevant.",
    ],
    correctIndex: 0,
    explanation:
      "Week 14’s overview describes how the reading opens anti-essentialist possibilities for theorizing race and anti-racist politics based in cultural labor.",
    citationLabel: "SYL-W14 (Steppin’ out of Whiteness)",
  },
  {
    id: "q6-continuum-colonized",
    scenario:
      "In a debate, someone insists: “Real jazz dance is only one polished ‘modern’ look (like Broadway/TV). Everything else isn’t jazz.” What’s the most course-aligned response?",
    choices: [
      "Agree—jazz dance has one correct definition and one correct look.",
      "Push a critical discussion that decenters colonized definitions of ‘what makes jazz jazz,’ and considers jazz as a continuum shaped by lineage, myth, and history.",
      "Decide by making a single checklist of steps and labeling anything outside it as ‘not jazz.’",
    ],
    correctIndex: 1,
    explanation:
      "The Jazz Dance Continuum unit explicitly aims to decenter colonized mindsets of what makes jazz dance jazz dance.",
    citationLabel: "SYL-W15 (Jazz Dance Continuum)",
  },
]

export function JazzContextChallenge() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)

  const totalQuestions = jazzQuestions.length
  const currentQuestion = jazzQuestions[currentIndex]

  const isFinished = currentIndex >= totalQuestions

  const handleAnswer = (choiceIndex: number) => {
    if (isAnswered || isFinished) return

    setSelectedIndex(choiceIndex)
    setIsAnswered(true)

    if (choiceIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (!isAnswered && !isFinished) return

    const nextIndex = currentIndex + 1
    if (nextIndex < totalQuestions) {
      setCurrentIndex(nextIndex)
      setSelectedIndex(null)
      setIsAnswered(false)
    } else {
      // mark as finished by moving index past last question
      setCurrentIndex(totalQuestions)
    }
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setSelectedIndex(null)
    setIsAnswered(false)
    setScore(0)
  }

  const progressValue = useMemo(() => {
    if (isFinished) return 100
    return ((currentIndex + 1) / totalQuestions) * 100
  }, [currentIndex, isFinished, totalQuestions])

  if (isFinished) {
    return (
      <section aria-labelledby="jazz-context-challenge-heading" className="py-12">
        <div className="max-w-3xl mx-auto px-4">
          <Card className="border-primary/30">
            <CardHeader className="space-y-2 text-center">
              <Badge variant="secondary" className="mx-auto mb-2 w-fit">
                Mini-Game Complete
              </Badge>
              <CardTitle id="jazz-context-challenge-heading" className="text-2xl md:text-3xl">
                Jazz Context Challenge Results
              </CardTitle>
              <p className="text-muted-foreground text-sm md:text-base">
                You scored {score} out of {totalQuestions}.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">Key takeaways that connect back to my thesis:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Jazz dance meaning depends on context and habitus, not just isolated steps or technique.</li>
                  <li>
                    Lineage, community, and power dynamics shape who gets to define what “counts” as jazz and whose
                    stories are preserved.
                  </li>
                  <li>
                    Thinking of jazz as improvisation under constraints mirrors how I think about building systems in
                    computer science.
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 justify-center">
                <Button onClick={handleReset} size="lg">
                  Play again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="jazz-context-challenge-heading" className="py-12">
      <div className="max-w-3xl mx-auto px-4">
        <Card>
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <Badge variant="secondary" className="mb-1">
                  Mini-Game
                </Badge>
                <CardTitle id="jazz-context-challenge-heading" className="text-2xl md:text-3xl">
                  Jazz Context Challenge
                </CardTitle>
              </div>
              <div className="text-right text-xs md:text-sm text-muted-foreground">
                Question {currentIndex + 1} of {totalQuestions}
              </div>
            </div>
            <div className="space-y-2">
              <Progress value={progressValue} aria-label="Quiz progress" />
              <p className="text-xs text-muted-foreground">
                Score: {score} / {totalQuestions}
              </p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm md:text-base leading-relaxed">{currentQuestion.scenario}</p>
            </div>

            <div className="flex flex-col gap-3">
              {currentQuestion.choices.map((choice, index) => {
                const isSelected = selectedIndex === index
                const isCorrectChoice = index === currentQuestion.correctIndex

                let variant: "default" | "outline" | "secondary" = "outline"
                if (isAnswered) {
                  if (isCorrectChoice) variant = "default"
                  else if (isSelected && !isCorrectChoice) variant = "secondary"
                } else if (isSelected) {
                  variant = "default"
                }

                return (
                  <Button
                    key={choice}
                    variant={variant}
                    disabled={isAnswered}
                    className="justify-start text-left whitespace-normal h-auto py-3"
                    onClick={() => handleAnswer(index)}
                    aria-pressed={isSelected}
                    aria-disabled={isAnswered}
                  >
                    <span className="mr-2 font-semibold text-xs uppercase text-muted-foreground">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    <span className="text-sm md:text-base">{choice}</span>
                  </Button>
                )
              })}
            </div>

            {isAnswered && (
              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={selectedIndex === currentQuestion.correctIndex ? "default" : "destructive"}>
                    {selectedIndex === currentQuestion.correctIndex ? "Correct" : "Try again next time"}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    Citation:
                    <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wide">
                      [{currentQuestion.citationLabel}]
                    </span>
                  </span>
                </div>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            <div className="flex justify-between items-center pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-xs md:text-sm"
                aria-label="Reset quiz and start over"
              >
                Reset game
              </Button>
              <Button
                size="sm"
                onClick={handleNext}
                disabled={!isAnswered}
                className="text-xs md:text-sm"
                aria-label={currentIndex + 1 === totalQuestions ? "Finish quiz" : "Go to next question"}
              >
                {currentIndex + 1 === totalQuestions ? "See results" : "Next question"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}


