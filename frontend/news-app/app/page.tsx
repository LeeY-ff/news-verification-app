"use client"

import Image from "next/image"
import Link from "next/link"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LandingPage() {
const router = useRouter()
const [claim, setClaim] = useState("")

const mockClaims = {
  supported: "Something Supported here.",
  contradicted: "Something Contradicted here.",
  insufficient: "Something Insufficient here."
}

const goToResult = (type: string, text?: string) => {
  const value = text ?? claim
  router.push(`/results?type=${type}&claim=${encodeURIComponent(value)}`)
}

const analyzeClaim = () => {
  if (!claim.trim()) return

  const types = ["supported", "contradicted", "insufficient"]
  const randomType = types[Math.floor(Math.random() * types.length)]

  router.push(
    `/results?type=${randomType}&claim=${encodeURIComponent(claim)}`
  )
}


  return (
    <div className="bg-white">
      <div className="relative isolate px-6 pt-2 lg:px-8">
      <header className="flex items-center justify-between px-6 py-4 lg:px-12">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" width={36} height={36} alt="logo" />
          <span className="font-semibold text-lg">VerifyAI</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm text-gray-600">
          <Link className="text-blue-900 hover:text-blue-500" href="works">How it works</Link>
          <Link className="text-blue-900 hover:text-blue-500" href="/about">About</Link>
          <Link className="text-blue-900 hover:text-blue-500" href="/stats">Stats</Link>
        </nav>
      </header>
        <div
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5
              -translate-x-1/2 rotate-30 bg-linear-to-tr
              from-[#ff80b5] to-[#9089fc] opacity-30
              sm:left-[calc(50%-30rem)] sm:w-288.75"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-2xl py-12">
          <div className="text-center">
            <Image
              src="/logo.png"
              width={160}
              height={160}
              alt="Platform logo"
              className="inline-block mb-6"
            />

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Verify news with evidence, not assumptions.
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              An AI-assisted platform that evaluates how strongly a claim is
              supported or contradicted across independent, reliable sources.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4">
              <Textarea
                rows={4}
                value={claim}
                onChange={(e) => setClaim(e.target.value)}
                placeholder="Enter a factual claim to verify…"
                className="max-w-xl resize-none rounded-xl shadow-sm"
              />

              <Button
                size="lg"
                onClick={analyzeClaim}
                className="rounded-xl bg-indigo-600 px-8 hover:bg-indigo-500"
              >
                Analyze Claim
              </Button>

            </div>
          </div>
        </div>

        <div
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5
              -translate-x-1/2 bg-linear-to-tr
              from-[#ff80b5] to-[#9089fc] opacity-30
              sm:left-[calc(50%+36rem)] sm:w-288.75"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </div>
    </div>
  )
}
