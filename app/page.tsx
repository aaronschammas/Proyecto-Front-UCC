"use client"

import { useState } from "react"
import Dashboard from "@/components/dashboard"
import QuizView from "@/components/quiz-view"
import type { Quiz } from "@/types/quiz"

export default function Home() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([
    {
      id: "1",
      title: "Arquitectura de Sistemas",
      description: "Evaluación de conceptos básicos",
      icon: "🏛️",
      completed: false,
      score: 0,
      totalQuestions: 4,
      questions: [
        {
          id: "1",
          question: "¿Cuál es la responsabilidad principal de una arquitectura?",
          type: "multiple",
          options: ["A) Decorar", "B) Estructurar y organizar", "C) Crear"],
          correctAnswer: "B",
          explanation:
            "La arquitectura tiene como responsabilidad principal estructurar y organizar sistemas complejos.",
        },
        {
          id: "2",
          question: "¿Qué es un patrón arquitectónico?",
          type: "multiple",
          options: [
            "A) Un diseño repetitivo",
            "B) Una solución reutilizable a problemas comunes",
            "C) Un error de código",
          ],
          correctAnswer: "B",
          explanation:
            "Los patrones arquitectónicos son soluciones reutilizables para problemas arquitectónicos comunes.",
        },
        {
          id: "3",
          question: "¿Cuáles son los pilares de una buena arquitectura?",
          type: "multiple",
          options: [
            "A) Complejidad y confusión",
            "B) Escalabilidad, mantenibilidad y rendimiento",
            "C) Solo velocidad",
          ],
          correctAnswer: "B",
          explanation: "Una buena arquitectura debe ser escalable, mantenible y eficiente en rendimiento.",
        },
        {
          id: "4",
          question: "¿Qué es la escalabilidad horizontal?",
          type: "multiple",
          options: ["A) Agregar más servidores", "B) Mejorar un servidor existente", "C) Reducir costos"],
          correctAnswer: "A",
          explanation:
            "La escalabilidad horizontal implica agregar más recursos (servidores) en lugar de mejorar uno existente.",
        },
      ],
    },
  ])

  const [currentQuiz, setCurrentQuiz] = useState<string | null>(null)
  const [showUpload, setShowUpload] = useState(false)

  const handleQuizSelect = (quizId: string) => {
    setCurrentQuiz(quizId)
  }

  const handleQuizComplete = (quizId: string, score: number, totalQuestions: number) => {
    setQuizzes(quizzes.map((q) => (q.id === quizId ? { ...q, completed: true, score } : q)))
    setCurrentQuiz(null)
  }

  const handleUploadQuiz = (newQuiz: Quiz) => {
    setQuizzes([...quizzes, newQuiz])
    setShowUpload(false)
  }

  const handleDeleteQuiz = (quizId: string) => {
    setQuizzes(quizzes.filter((q) => q.id !== quizId))
  }

  if (currentQuiz) {
    const quiz = quizzes.find((q) => q.id === currentQuiz)
    if (quiz) {
      return (
        <QuizView
          quiz={quiz}
          onComplete={(score, total) => handleQuizComplete(currentQuiz, score, total)}
          onBack={() => setCurrentQuiz(null)}
        />
      )
    }
  }

  return (
    <Dashboard
      quizzes={quizzes}
      onSelectQuiz={handleQuizSelect}
      onUpload={handleUploadQuiz}
      onDelete={handleDeleteQuiz}
      showUpload={showUpload}
      onToggleUpload={setShowUpload}
    />
  )
}
