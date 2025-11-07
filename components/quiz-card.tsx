"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Quiz } from "@/types/quiz"

interface QuizCardProps {
  quiz: Quiz
  onSelect: () => void
  onDelete: () => void
}

export default function QuizCard({ quiz, onSelect, onDelete }: QuizCardProps) {
  return (
    <Card className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
      <div className="p-6">
        <div className="text-5xl mb-4">{quiz.icon}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{quiz.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{quiz.description}</p>

        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-1">Preguntas: {quiz.totalQuestions}</div>
          {quiz.completed && (
            <div className="flex items-center gap-2">
              <div className="text-sm font-semibold text-green-600">Completado</div>
              <div className="text-lg font-bold text-green-600">{quiz.score}%</div>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            onClick={onSelect}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
          >
            {quiz.completed ? "Reintentar" : "Comenzar"}
          </Button>
          <Button
            onClick={onDelete}
            className="px-4 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg font-semibold transition"
          >
            Eliminar
          </Button>
        </div>
      </div>
    </Card>
  )
}
