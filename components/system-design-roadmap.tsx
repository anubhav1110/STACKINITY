"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface RoadmapModule {
  id: number
  title: string
  description: string
  lessonsCount: number
  lessonsCompleted: number
  topics: Array<{
    id: number
    title: string
    completed: boolean
  }>
}

interface SystemDesignRoadmapProps {
  modules: RoadmapModule[]
  totalProgress: number
}

export default function SystemDesignRoadmap({ modules, totalProgress }: SystemDesignRoadmapProps) {
  const completedLessons = modules.reduce((acc, module) => acc + module.lessonsCompleted, 0)
  const totalLessons = modules.reduce((acc, module) => acc + module.lessonsCount, 0)

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <Card className="border-primary/30 bg-gradient-to-r from-primary/10 to-transparent">
        <CardHeader>
          <CardTitle className="text-2xl">Your Learning Journey</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-sm font-semibold text-primary">
              {completedLessons}/{totalLessons} Lessons
            </span>
          </div>
          <div className="w-full bg-secondary/30 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary to-primary/70 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${totalProgress}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {totalProgress.toFixed(0)}% of System Design Fundamentals Complete
          </p>
        </CardContent>
      </Card>

      {/* Roadmap Modules */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Complete Learning Roadmap</h2>
        {modules.map((module, index) => {
          const moduleProgress = (module.lessonsCompleted / module.lessonsCount) * 100

          return (
            <Card key={module.id} className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-bold">
                        {index + 1}
                      </span>
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                    </div>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-primary">
                      {module.lessonsCompleted}/{module.lessonsCount}
                    </p>
                    <p className="text-xs text-muted-foreground">lessons</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="w-full bg-secondary/30 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${moduleProgress}%` }}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {module.topics.map((topic) => (
                    <div key={topic.id} className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full transition-all ${
                          topic.completed ? "bg-green-500" : "bg-secondary"
                        }`}
                      />
                      <span
                        className={`text-xs ${
                          topic.completed ? "text-green-500 line-through opacity-60" : "text-muted-foreground"
                        }`}
                      >
                        {topic.title}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Completion Milestones */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Milestones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { percentage: 33, label: "1/3 - Fundamentals Mastered" },
              { percentage: 66, label: "2/3 - Intermediate Skills" },
              { percentage: 100, label: "3/3 - System Design Expert" },
            ].map((milestone) => (
              <div key={milestone.percentage} className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    totalProgress >= milestone.percentage
                      ? "bg-green-500/20 text-green-400"
                      : "bg-secondary/50 text-muted-foreground"
                  }`}
                >
                  {milestone.percentage}%
                </div>
                <span
                  className={`text-sm ${
                    totalProgress >= milestone.percentage ? "text-foreground font-medium" : "text-muted-foreground"
                  }`}
                >
                  {milestone.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
