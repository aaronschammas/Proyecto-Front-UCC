export interface Question {
  id: string
  question: string
  type: "multiple" | "true-false" | "short-answer"
  options: string[]
  correctAnswer: string
  explanation: string
}

export interface Quiz {
  id: string
  title: string
  description: string
  icon: string
  completed: boolean
  score: number
  totalQuestions: number
  questions: Question[]
}
