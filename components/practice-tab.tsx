"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ProblemViewer from "./problem-viewer"

const problems = [
  {
    id: 1,
    title: "Design a URL Shortener",
    difficulty: "Medium",
    category: "System Design",
    description: "Design a service like bit.ly that converts long URLs to short ones",
    timeLimit: 45,
    constraints: ["Handle 500M URLs", "100K requests/sec", "URLs expire after 5 years"],
  },
  {
    id: 2,
    title: "Build a Cache System",
    difficulty: "Medium",
    category: "Caching",
    description: "Implement an LRU cache with TTL support and multi-threading",
    timeLimit: 60,
    constraints: ["Thread-safe operations", "O(1) access time", "Memory efficient"],
  },
  {
    id: 3,
    title: "Design Twitter Feed",
    difficulty: "Hard",
    category: "System Design",
    description: "Create a real-time feed system for millions of users",
    timeLimit: 90,
    constraints: ["2B users", "500K tweets/sec", "Real-time updates"],
  },
  {
    id: 4,
    title: "Design a Message Queue",
    difficulty: "Hard",
    category: "Distributed Systems",
    description: "Build a reliable message broker with exactly-once delivery",
    timeLimit: 75,
    constraints: ["Fault tolerance", "Order preservation", "High throughput"],
  },
  {
    id: 5,
    title: "Design Payment System",
    difficulty: "Hard",
    category: "System Design",
    description: "Create a scalable payment processing system",
    timeLimit: 90,
    constraints: ["ACID compliance", "High availability", "Fraud detection"],
  },
  {
    id: 6,
    title: "Design Search Engine",
    difficulty: "Hard",
    category: "System Design",
    description: "Build a search engine that indexes billions of documents",
    timeLimit: 120,
    constraints: ["Sub-second search", "Relevance ranking", "Scale to 10M QPS"],
  },
]

export default function PracticeTab() {
  const [selectedProblem, setSelectedProblem] = useState<number | null>(null)
  const [completedProblems, setCompletedProblems] = useState<number[]>([])

  const problem = problems.find((p) => p.id === selectedProblem)

  if (selectedProblem && problem) {
    return (
      <ProblemViewer
        problem={problem}
        onBack={() => setSelectedProblem(null)}
        onComplete={() => {
          setCompletedProblems([...completedProblems, selectedProblem])
          setSelectedProblem(null)
        }}
      />
    )
  }

  const difficultyColors = {
    Easy: "text-green-400",
    Medium: "text-yellow-400",
    Hard: "text-red-400",
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Practice Problems</h2>
          <p className="text-muted-foreground">
            Complete {completedProblems.length} of {problems.length} problems
          </p>
        </div>
        <div className="bg-primary/20 px-4 py-2 rounded-lg">
          <p className="text-sm font-semibold text-primary">
            {Math.round((completedProblems.length / problems.length) * 100)}% Complete
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {problems.map((problem) => (
          <Card
            key={problem.id}
            className={`hover:border-primary/50 transition-colors cursor-pointer ${completedProblems.includes(problem.id) ? "border-primary/50 bg-primary/5" : ""}`}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle className="text-lg">{problem.title}</CardTitle>
                    {completedProblems.includes(problem.id) && <span className="text-green-400">✓</span>}
                  </div>
                  <CardDescription>{problem.description}</CardDescription>
                </div>
                <div className="text-right">
                  <p
                    className={`font-semibold ${difficultyColors[problem.difficulty as keyof typeof difficultyColors]}`}
                  >
                    {problem.difficulty}
                  </p>
                  <p className="text-xs text-muted-foreground">{problem.timeLimit} min</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                {problem.constraints.map((constraint, idx) => (
                  <span key={idx} className="text-xs bg-muted/30 text-muted-foreground px-2 py-1 rounded">
                    {constraint}
                  </span>
                ))}
              </div>
              <Button onClick={() => setSelectedProblem(problem.id)} className="w-full bg-primary hover:bg-primary/90">
                {completedProblems.includes(problem.id) ? "Review Solution" : "Start Problem"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
