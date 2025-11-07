"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Question from "./question"
import type { Quiz } from "@/types/quiz"

interface QuizViewProps {
  quiz: Quiz
  onComplete: (score: number, totalQuestions: number) => void
  onBack: () => void
}

export default function QuizView({ quiz, onComplete, onBack }: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)

  const currentQuestion = quiz.questions[currentIndex]
  const isLastQuestion = currentIndex === quiz.questions.length - 1

  const handleAnswer = (answer: string) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: answer,
    })
  }

  const handleNext = () => {
    if (isLastQuestion) {
      calculateScore()
    } else {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const calculateScore = () => {
    const correctAnswers = quiz.questions.filter((q) => answers[q.id] === q.correctAnswer).length
    const score = Math.round((correctAnswers / quiz.questions.length) * 100)
    setShowResults(true)
    onComplete(score, quiz.questions.length)
  }

  if (showResults) {
    const correctAnswers = quiz.questions.filter((q) => answers[q.id] === q.correctAnswer).length
    const score = Math.round((correctAnswers / quiz.questions.length) * 100)

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8 flex items-center justify-center">
        <Card className="bg-white rounded-lg shadow-2xl p-12 max-w-md w-full text-center">
          <div className="text-6xl font-bold text-green-600 mb-4">{score}%</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Excelente!</h2>
          <p className="text-gray-600 mb-6">
            Respondiste correctamente {correctAnswers} de {quiz.questions.length} preguntas
          </p>

          <div className="mb-6 space-y-2">
            {quiz.questions.map((q, idx) => {
              const isCorrect = answers[q.id] === q.correctAnswer
              return (
                <div
                  key={q.id}
                  className={`p-3 rounded-lg ${isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                >
                  <div className="font-semibold text-sm">Pregunta {idx + 1}</div>
                  <div className="text-xs">{isCorrect ? "✓ Correcta" : "✗ Incorrecta"}</div>
                </div>
              )
            })}
          </div>

          <Button
            onClick={onBack}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Volver al Inicio
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{quiz.title}</h1>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">
              Pregunta {currentIndex + 1} de {quiz.questions.length}
            </span>
            <div className="w-32 bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentIndex + 1) / quiz.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question */}
        <Card className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <Question question={currentQuestion} selectedAnswer={answers[currentQuestion.id]} onAnswer={handleAnswer} />
        </Card>

        {/* Navigation */}
        <div className="flex gap-4">
          <Button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:opacity-50 text-gray-900 py-3 rounded-lg font-semibold"
          >
            Anterior
          </Button>
          <Button
            onClick={handleNext}
            disabled={!answers[currentQuestion.id]}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold"
          >
            {isLastQuestion ? "Finalizar" : "Siguiente"}
          </Button>
        </div>

        <Button
          onClick={onBack}
          className="w-full mt-4 bg-red-100 hover:bg-red-200 text-red-600 py-2 rounded-lg font-semibold"
        >
          Salir
        </Button>
      </div>
    </div>
  )
}
