"use client"

import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Loader2, FileText, ExternalLink } from "lucide-react"

type VerdictType = "supported" | "contradicted" | "insufficient"

interface Source {
  title: string
  url: string
  snippet: string
}

export default function ResultsPage() {
  const params = useSearchParams()

  const claim = params.get("claim") || ""
  const typeParam = (params.get("type") as VerdictType) || "insufficient"

  const [loading, setLoading] = useState(true)
  const [verdict, setVerdict] = useState<VerdictType>("insufficient")
  const [confidence, setConfidence] = useState(0)
  const [supporting, setSupporting] = useState<Source[]>([])
  const [contradicting, setContradicting] = useState<Source[]>([])
  const [reasoning, setReasoning] = useState("")


  useEffect(() => {
    mockAnalyze(typeParam)
  }, [typeParam])

  const mockAnalyze = async (type: VerdictType) => {
    setLoading(true)

    await new Promise((r) => setTimeout(r, 1200))

    const mockSupporting: Source[] = [
      {
        title: "SANA",
        url: "https://SANA.com",
        snippet:
          "here here"
      },
      {
        title: "BBC",
        url: "https://bbc.com",
        snippet:
          "Do you wear wigs?"
      }
    ]

    const mockContradicting: Source[] = [
      {
        title: "Whodunit",
        url: "https://news.com",
        snippet:
          "No i do not"
      },
      {
        title: "Somethinghere",
        url: "https://something.com",
        snippet:
          "Will you wear wigs?"
      }
    ]

    /* supported */
    if (type === "supported") {
      setSupporting(mockSupporting)
      setContradicting(mockContradicting.slice(0, 1))
      setConfidence(86)
      setReasoning(
        "Preview here."
      )
    }

    /* contradicted */
    if (type === "contradicted") {
      setSupporting([])
      setContradicting(mockContradicting)
      setConfidence(78)
      setReasoning(
        "Preview here"
      )
    }

    /* insufficient */
    if (type === "insufficient") {
      setSupporting([])
      setContradicting([])
      setConfidence(32)
      setReasoning(
        "Preview Here."
      )
    }

    setVerdict(type)
    setLoading(false)
  }

  const verdictColor = {
    supported: "bg-green-100 text-green-700",
    contradicted: "bg-red-100 text-red-700",
    insufficient: "bg-yellow-100 text-yellow-700"
  }

  const totalSources = supporting.length + contradicting.length

  return (
    <main className="min-h-screen bg-muted/40 p-8">
      <div className="max-w-6xl mx-auto space-y-10">

        <Card className="rounded-2xl shadow">
          <CardHeader>
            <CardTitle>Your Claim</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            {claim || "No claim provided"}
          </CardContent>
        </Card>

        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin" size={28} />
          </div>
        )}

        {!loading && (
          <div className="grid lg:grid-cols-3 gap-6">

            <Card className="lg:col-span-2 rounded-2xl shadow-lg">
              <CardHeader className="flex flex-row justify-between items-center">
                <CardTitle>Verdict</CardTitle>

                <Badge className={`capitalize ${verdictColor[verdict]}`}>
                  {verdict}
                </Badge>
              </CardHeader>

              <CardContent className="space-y-6">

                <div>
                  <p className="text-sm font-medium mb-2">
                    Confidence Score: {confidence}%
                  </p>
                  <Progress value={confidence} />
                </div>

                <div className="flex gap-3 text-xs text-muted-foreground">
                  <Badge variant="secondary">
                    {totalSources} sources analyzed
                  </Badge>
                  <Badge variant="secondary">
                    {supporting.length} supporting
                  </Badge>
                  <Badge variant="secondary">
                    {contradicting.length} contradicting
                  </Badge>
                </div>

                <Separator />

                <div className="grid md:grid-cols-2 gap-6">
                  <SourceList title="Supporting Evidence" items={supporting} />
                  <SourceList title="Contradicting Evidence" items={contradicting} />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow">
              <CardHeader className="flex flex-row items-center gap-2">
                <FileText size={18} />
                <CardTitle>Explain Reasoning</CardTitle>
              </CardHeader>

              <CardContent className="text-sm text-muted-foreground space-y-3">
                <p>{reasoning}</p>

                <Separator />

                <ul className="list-disc pl-4 space-y-1">
                  <li>Semantic similarity scoring</li>
                  <li>Cross-source agreement analysis</li>
                  <li>Contradiction detection</li>
                  <li>Confidence weighted by number of sources</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </main>
  )
}

function SourceList({
  title,
  items
}: {
  title: string
  items: Source[]
}) {
  return (
    <div>
      <h3 className="font-semibold mb-2">{title}</h3>

      <ScrollArea className="h-56 border rounded-xl p-3">
        <div className="space-y-3">

          {items.length === 0 && (
            <p className="text-xs text-muted-foreground italic">
              No sources found
            </p>
          )}

          {items.map((src, i) => (
            <a
              key={i}
              href={src.url}
              target="_blank"
              className="block rounded-lg p-3 hover:bg-muted transition space-y-1"
            >
              <div className="flex items-center justify-between">
                <p className="font-medium text-sm">{src.title}</p>
                <ExternalLink size={14} />
              </div>

              <p className="text-xs text-muted-foreground line-clamp-3">
                {src.snippet}
              </p>
            </a>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
