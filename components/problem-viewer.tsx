"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Problem {
  id: number
  title: string
  difficulty: string
  category: string
  description: string
  timeLimit: number
  constraints: string[]
}

interface ProblemViewerProps {
  problem: Problem
  onBack: () => void
  onComplete: () => void
}

interface Evaluation {
  score: number
  strengths: string[]
  improvements: string[]
  missing_aspects: string[]
  feedback: string
  rating: string
}

export default function ProblemViewer({ problem, onBack, onComplete }: ProblemViewerProps) {
  const [isStarted, setIsStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(problem.timeLimit * 60)
  const [approach, setApproach] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null)
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [evaluationError, setEvaluationError] = useState<string | null>(null)

  useEffect(() => {
    if (!isStarted) return

    if (timeLeft <= 0) {
      handleSubmitForEvaluation()
      return
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [isStarted, timeLeft])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const sampleApproach = `1. Define Requirements
   - Users: 500M, Requests: 100K/sec
   - 5-year expiration policy
   
2. High-Level Design
   - Load balancer
   - Web servers (stateless)
   - Database (sharded)
   - Cache layer (Redis)
   
3. Database Schema
   - Table: urls (id, short_code, original_url, created_at, expires_at)
   - Index on short_code for fast lookups
   
4. Algorithm
   - Use base62 encoding for URL generation
   - Store in distributed database
   - Cache hot URLs
   
5. Scaling Considerations
   - Database sharding by user_id
   - Read replicas for analytics
   - CDN for static content`

  const handleSubmitForEvaluation = async () => {
    if (!approach.trim()) {
      setEvaluationError("Please write a solution before submitting")
      return
    }

    setIsEvaluating(true)
    setEvaluationError(null)

    try {
      const response = await fetch("/api/evaluate-solution", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemTitle: problem.title,
          problemDescription: problem.description,
          constraints: problem.constraints,
          userSolution: approach,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to evaluate solution")
      }

      const result = await response.json()
      setEvaluation(result)
      setSubmitted(true)
    } catch (error) {
      console.error("[v0] Evaluation request error:", error)
      setEvaluationError("Failed to evaluate solution. Please try again.")
      setIsEvaluating(false)
    }
  }

  if (!isStarted) {
    return (
      <div className="space-y-6">
        <Button variant="outline" onClick={onBack}>
          ← Back
        </Button>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl mb-2">{problem.title}</CardTitle>
                  <CardDescription>{problem.category}</CardDescription>
                </div>
                <span className="text-red-400 font-semibold">{problem.difficulty}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Requirements:</h3>
                <p className="text-sm text-foreground/80">{problem.description}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Constraints:</h3>
                <ul className="space-y-2">
                  {problem.constraints.map((constraint, idx) => (
                    <li key={idx} className="text-sm flex items-center gap-2">
                      <span className="text-primary">•</span> {constraint}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Evaluation Criteria</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Functional requirements met
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Scalability and performance
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Data consistency approach
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Failure handling strategy
                </li>
              </ul>

              <div className="pt-4 mt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-4">Time Limit: {problem.timeLimit} minutes</p>
                <Button onClick={() => setIsStarted(true)} className="w-full bg-green-600 hover:bg-green-700">
                  Start Problem
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={onBack}>
          ← Back
        </Button>
        <div className={`text-2xl font-bold ${timeLeft < 600 ? "text-red-400" : "text-primary"}`}>
          {minutes}:{seconds.toString().padStart(2, "0")}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl mb-2">{problem.title}</CardTitle>
                  <CardDescription>{problem.category}</CardDescription>
                </div>
                <span className="text-red-400 font-semibold">{problem.difficulty}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Requirements:</h3>
                <p className="text-sm text-foreground/80">{problem.description}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Constraints:</h3>
                <ul className="space-y-2">
                  {problem.constraints.map((constraint, idx) => (
                    <li key={idx} className="text-sm flex items-center gap-2">
                      <span className="text-primary">•</span> {constraint}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Evaluation Criteria</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Functional requirements met
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Scalability and performance
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Data consistency approach
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Failure handling strategy
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Your Solution</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <textarea
                value={approach}
                onChange={(e) => setApproach(e.target.value)}
                placeholder="Write your system design approach here..."
                disabled={submitted && evaluation}
                className="flex-1 bg-muted/30 border border-border rounded-lg p-3 text-sm font-mono text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary resize-none disabled:opacity-50"
              />
              <div className="mt-4 pt-4 border-t border-border space-y-2">
                <Button
                  onClick={handleSubmitForEvaluation}
                  disabled={isEvaluating || (submitted && evaluation)}
                  className="w-full"
                >
                  {isEvaluating ? "Evaluating..." : "Submit for AI Evaluation"}
                </Button>
                {!submitted && (
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" onClick={() => setApproach(sampleApproach)}>
                      View Sample Approach
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setApproach("")}
                      className="text-foreground/70 hover:text-foreground"
                    >
                      Clear & Write Own
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {evaluationError && (
        <Card className="border-red-500/50 bg-red-500/5">
          <CardContent className="pt-6">
            <p className="text-sm text-red-400">{evaluationError}</p>
          </CardContent>
        </Card>
      )}

      {submitted && evaluation && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>AI Evaluation Results</CardTitle>
                <CardDescription>Detailed feedback on your system design</CardDescription>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">{evaluation.score}</p>
                <p className="text-sm text-muted-foreground">/100</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Rating Badge */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">Rating:</span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  evaluation.rating === "Excellent"
                    ? "bg-green-500/20 text-green-400"
                    : evaluation.rating === "Good"
                      ? "bg-blue-500/20 text-blue-400"
                      : evaluation.rating === "Fair"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                }`}
              >
                {evaluation.rating}
              </span>
            </div>

            {/* Strengths */}
            <div>
              <h4 className="font-semibold mb-3 text-green-400">Strengths</h4>
              <ul className="space-y-2">
                {evaluation.strengths.map((strength, idx) => (
                  <li key={idx} className="text-sm flex gap-2">
                    <span className="text-green-400 flex-shrink-0">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Improvement */}
            <div>
              <h4 className="font-semibold mb-3 text-yellow-400">Areas for Improvement</h4>
              <ul className="space-y-2">
                {evaluation.improvements.map((improvement, idx) => (
                  <li key={idx} className="text-sm flex gap-2">
                    <span className="text-yellow-400 flex-shrink-0">→</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Missing Aspects */}
            <div>
              <h4 className="font-semibold mb-3 text-blue-400">Missing Aspects</h4>
              <ul className="space-y-2">
                {evaluation.missing_aspects.map((aspect, idx) => (
                  <li key={idx} className="text-sm flex gap-2">
                    <span className="text-blue-400 flex-shrink-0">•</span>
                    <span>{aspect}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Feedback */}
            <div>
              <h4 className="font-semibold mb-3">Detailed Feedback</h4>
              <p className="text-sm text-foreground/80 whitespace-pre-wrap">{evaluation.feedback}</p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <Button
                variant="outline"
                onClick={() => {
                  setSubmitted(false)
                  setEvaluation(null)
                  setApproach("")
                }}
              >
                Try Again
              </Button>
              <Button onClick={onComplete} className="bg-primary hover:bg-primary/90">
                Mark as Complete
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
