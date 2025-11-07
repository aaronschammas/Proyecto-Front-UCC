"use client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import QuizCard from "./quiz-card"
import UploadQuizModal from "./upload-quiz-modal"
import type { Quiz } from "@/types/quiz"

interface DashboardProps {
  quizzes: Quiz[]
  onSelectQuiz: (quizId: string) => void
  onUpload: (quiz: Quiz) => void
  onDelete: (quizId: string) => void
  showUpload: boolean
  onToggleUpload: (show: boolean) => void
}

export default function Dashboard({
  quizzes,
  onSelectQuiz,
  onUpload,
  onDelete,
  showUpload,
  onToggleUpload,
}: DashboardProps) {
  const completedCount = quizzes.filter((q) => q.completed).length
  const averageScore =
    quizzes.filter((q) => q.completed).length > 0
      ? Math.round(
          quizzes.filter((q) => q.completed).reduce((sum, q) => sum + q.score, 0) /
            quizzes.filter((q) => q.completed).length,
        )
      : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Proyecto de Cuestionarios</h1>
       
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm text-gray-600 mb-2">Cuestionarios Completados</div>
            <div className="text-3xl font-bold text-blue-600">
              {completedCount} / {quizzes.length}
            </div>
          </Card>
          <Card className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm text-gray-600 mb-2">Puntuación Promedio</div>
            <div className="text-3xl font-bold text-indigo-600">{averageScore}%</div>
          </Card>
          <Card className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm text-gray-600 mb-2">Total de Preguntas</div>
            <div className="text-3xl font-bold text-purple-600">
              {quizzes.reduce((sum, q) => sum + q.totalQuestions, 0)}
            </div>
          </Card>
        </div>

        {/* Upload Button */}
        <div className="mb-8">
          <Button
            onClick={() => onToggleUpload(!showUpload)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            {showUpload ? "Cerrar" : "+ Agregar Cuestionario"}
          </Button>
        </div>

        {/* Upload Modal */}
        {showUpload && (
          <div className="mb-8">
            <UploadQuizModal onUpload={onUpload} onClose={() => onToggleUpload(false)} />
          </div>
        )}

        {/* Quiz Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz.id}
              quiz={quiz}
              onSelect={() => onSelectQuiz(quiz.id)}
              onDelete={() => onDelete(quiz.id)}
            />
          ))}
        </div>

        {quizzes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay cuestionarios</p>
          </div>
        )}
      </div>
    </div>
  )
}
