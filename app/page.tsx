"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import LearningTab from "@/components/learning-tab"
import PracticeTab from "@/components/practice-tab"
import Header from "@/components/header"
import SystemDesignRoadmap from "@/components/system-design-roadmap"

export default function Home() {
  const [activeTab, setActiveTab] = useState("roadmap")
  const [completedLessons, setCompletedLessons] = useState<number[]>([])

  const roadmapModules = [
    {
      id: 1,
      title: "System Design Fundamentals",
      description: "Learn the core principles of designing scalable systems",
      lessonsCount: 3,
      lessonsCompleted: completedLessons.filter((id) => [1, 2, 3].includes(id)).length,
      topics: [
        { id: 1, title: "Scalability Concepts", completed: completedLessons.includes(1) },
        { id: 2, title: "Availability & Reliability", completed: completedLessons.includes(2) },
        { id: 3, title: "Latency & Throughput", completed: completedLessons.includes(3) },
      ],
    },
    {
      id: 2,
      title: "Databases & Data Storage",
      description: "Deep dive into database selection and optimization",
      lessonsCount: 3,
      lessonsCompleted: completedLessons.filter((id) => [4, 5, 6].includes(id)).length,
      topics: [
        { id: 4, title: "SQL vs NoSQL", completed: completedLessons.includes(4) },
        { id: 5, title: "Caching Strategies", completed: completedLessons.includes(5) },
        { id: 6, title: "Data Replication", completed: completedLessons.includes(6) },
      ],
    },
    {
      id: 3,
      title: "Distributed Systems",
      description: "Handle challenges of distributed computing",
      lessonsCount: 3,
      lessonsCompleted: completedLessons.filter((id) => [7, 8, 9].includes(id)).length,
      topics: [
        { id: 7, title: "Consistency Models", completed: completedLessons.includes(7) },
        { id: 8, title: "Message Queues", completed: completedLessons.includes(8) },
        { id: 9, title: "Consensus Algorithms", completed: completedLessons.includes(9) },
      ],
    },
  ]

  const totalProgress = (completedLessons.length / 9) * 100

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="roadmap" className="text-lg">
              🗺️ Roadmap
            </TabsTrigger>
            <TabsTrigger value="learning" className="text-lg">
              📚 Learning
            </TabsTrigger>
            <TabsTrigger value="practice" className="text-lg">
              ⚙️ Practice
            </TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap" className="space-y-6">
            <SystemDesignRoadmap modules={roadmapModules} totalProgress={totalProgress} />
          </TabsContent>

          <TabsContent value="learning" className="space-y-6">
            <LearningTab completedLessons={completedLessons} onCompletedChange={setCompletedLessons} />
          </TabsContent>

          <TabsContent value="practice" className="space-y-6">
            <PracticeTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
