"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

interface LearningTabProps {
  completedLessons: number[]
  onCompletedChange: (lessons: number[]) => void
}

const topics = [
  {
    id: 1,
    title: "System Design Fundamentals",
    description: "Learn the core principles of designing scalable systems",
    lessons: [
      {
        id: 1,
        title: "Scalability Concepts",
        content: "Understand horizontal vs vertical scaling, load balancing, and database sharding.",
      },
      {
        id: 2,
        title: "Availability & Reliability",
        content: "Learn about redundancy, failover mechanisms, and how to measure system reliability.",
      },
      {
        id: 3,
        title: "Latency & Throughput",
        content: "Master the trade-offs between response time and request capacity.",
      },
    ],
  },
  {
    id: 2,
    title: "Databases & Data Storage",
    description: "Deep dive into database selection and optimization",
    lessons: [
      {
        id: 4,
        title: "SQL vs NoSQL",
        content: "Compare relational and non-relational databases. Learn ACID vs BASE properties.",
      },
      {
        id: 5,
        title: "Caching Strategies",
        content: "Implement caching layers with Redis, Memcached, and cache invalidation patterns.",
      },
      {
        id: 6,
        title: "Data Replication",
        content: "Understand master-slave, peer-to-peer, and quorum-based replication.",
      },
    ],
  },
  {
    id: 3,
    title: "Distributed Systems",
    description: "Handle challenges of distributed computing",
    lessons: [
      {
        id: 7,
        title: "Consistency Models",
        content: "Explore strong, eventual, weak, and causal consistency in distributed systems.",
      },
      {
        id: 8,
        title: "Message Queues",
        content: "Learn about message brokers, pub-sub patterns, and event-driven architecture.",
      },
      { id: 9, title: "Consensus Algorithms", content: "Understand Paxos, Raft, and Byzantine Fault Tolerance." },
    ],
  },
]

export default function LearningTab({ completedLessons, onCompletedChange }: LearningTabProps) {
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null)
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null)
  const [notesOpen, setNotesOpen] = useState(false)
  const [notes, setNotes] = useState("")
  const [lessonNotes, setLessonNotes] = useState<Record<number, string>>({})
  const { toast } = useToast()

  const topic = topics.find((t) => t.id === selectedTopic)
  const lesson = topic?.lessons.find((l) => l.id === selectedLesson)

  const handleMarkComplete = () => {
    if (selectedLesson && !completedLessons.includes(selectedLesson)) {
      const newCompleted = [...completedLessons, selectedLesson]
      onCompletedChange(newCompleted)
      toast({
        title: "✓ Lesson Completed!",
        description: `Great job! You've completed "${lesson?.title}"`,
      })
    } else if (selectedLesson && completedLessons.includes(selectedLesson)) {
      const newCompleted = completedLessons.filter((id) => id !== selectedLesson)
      onCompletedChange(newCompleted)
      toast({
        title: "Lesson Unmarked",
        description: "Removed from completed lessons.",
      })
    }
  }

  const handleOpenNotes = () => {
    setNotes(lessonNotes[selectedLesson!] || "")
    setNotesOpen(true)
  }

  const handleSaveNotes = () => {
    if (selectedLesson) {
      setLessonNotes({
        ...lessonNotes,
        [selectedLesson]: notes,
      })
      toast({
        title: "✓ Notes Saved!",
        description: "Your notes have been saved successfully.",
      })
      setNotesOpen(false)
    }
  }

  return (
    <div className="space-y-6">
      {!selectedTopic ? (
        <div className="grid gap-4 md:grid-cols-3">
          {topics.map((topic) => (
            <Card
              key={topic.id}
              className="hover:border-primary/50 transition-colors cursor-pointer"
              onClick={() => setSelectedTopic(topic.id)}
            >
              <CardHeader>
                <CardTitle className="text-lg">{topic.title}</CardTitle>
                <CardDescription>{topic.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{topic.lessons.length} lessons</p>
                <Button variant="outline" className="w-full bg-transparent">
                  Explore
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : !selectedLesson ? (
        <div className="space-y-4">
          <Button variant="outline" onClick={() => setSelectedTopic(null)}>
            ← Back to Topics
          </Button>
          <Card>
            <CardHeader>
              <CardTitle>{topic?.title}</CardTitle>
              <CardDescription>{topic?.description}</CardDescription>
            </CardHeader>
          </Card>
          <div className="grid gap-3">
            {topic?.lessons.map((lesson) => (
              <Card
                key={lesson.id}
                className={`hover:border-primary/50 transition-colors cursor-pointer ${
                  completedLessons.includes(lesson.id) ? "border-primary/50 bg-primary/5" : ""
                }`}
                onClick={() => setSelectedLesson(lesson.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{lesson.title}</CardTitle>
                    {completedLessons.includes(lesson.id) && <span className="text-green-400">✓</span>}
                  </div>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full justify-start text-primary">
                    Start Lesson →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <Button variant="outline" onClick={() => setSelectedLesson(null)}>
            ← Back to Lessons
          </Button>
          <Card className="border-primary/30">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{lesson?.title}</CardTitle>
                {completedLessons.includes(selectedLesson) && (
                  <span className="text-green-400 text-sm font-medium">✓ Completed</span>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="prose prose-invert max-w-none">
                <p className="text-base leading-relaxed text-foreground/90">{lesson?.content}</p>
              </div>
              <div className="pt-6 border-t border-border flex gap-2">
                <Button className="bg-primary hover:bg-primary/90" onClick={handleMarkComplete}>
                  {completedLessons.includes(selectedLesson) ? "✓ Completed" : "Mark as Complete"}
                </Button>
                <Button variant="outline" onClick={handleOpenNotes}>
                  Take Notes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Dialog open={notesOpen} onOpenChange={setNotesOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Take Notes</DialogTitle>
            <DialogDescription>Write down your notes for "{lesson?.title}"</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder="Write your notes here..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-48 resize-none"
            />
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setNotesOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveNotes} className="bg-primary hover:bg-primary/90">
                Save Notes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
