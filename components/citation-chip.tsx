"use client"

import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { sources } from "@/components/sources"

interface CitationChipProps {
  citationId: string
}

export function CitationChip({ citationId }: CitationChipProps) {
  const source = sources.find((s) => s.id === citationId)

  if (!source) return null

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent transition-colors ml-1">
          [{citationId}]
        </Badge>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-2">
          <p className="font-semibold text-sm">{source.title}</p>
          <p className="text-xs text-muted-foreground">
            {source.author} • {source.type} • {source.week}
          </p>
          <a href={`#citation-${citationId}`} className="text-xs text-primary hover:underline block">
            View full citation →
          </a>
        </div>
      </PopoverContent>
    </Popover>
  )
}
