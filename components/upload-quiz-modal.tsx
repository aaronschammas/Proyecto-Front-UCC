"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Quiz, Question } from "@/types/quiz"

interface UploadQuizModalProps {
  onUpload: (quiz: Quiz) => void
  onClose: () => void
}

export default function UploadQuizModal({ onUpload, onClose }: UploadQuizModalProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [icon, setIcon] = useState("📝")
  const [questionsText, setQuestionsText] = useState("")
  const [error, setError] = useState("")

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string)
        setTitle(json.title || "")
        setDescription(json.description || "")
        setIcon(json.icon || "📝")
        setQuestionsText(JSON.stringify(json.questions || [], null, 2))
      } catch (err) {
        setError("Formato JSON inválido")
      }
    }
    reader.readAsText(file)
  }

  const handleSubmit = () => {
    setError("")

    if (!title.trim()) {
      setError("El título es requerido")
      return
    }

    try {
      const questions: Question[] = JSON.parse(questionsText)

      if (!Array.isArray(questions) || questions.length === 0) {
        setError("Debe haber al menos una pregunta")
        return
      }

      const newQuiz: Quiz = {
        id: Date.now().toString(),
        title,
        description,
        icon,
        completed: false,
        score: 0,
        totalQuestions: questions.length,
        questions,
      }

      onUpload(newQuiz)
    } catch (err) {
      setError("Las preguntas deben ser JSON válido")
    }
  }

  return (
    <Card className="bg-white rounded-lg shadow-lg p-8 max-w-2xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Agregar Nuevo Cuestionario</h2>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Título</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Ej: Arquitectura de Sistemas"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Breve descripción"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Icono (emoji)</label>
          <input
            type="text"
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="📝"
            maxLength={2}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Preguntas (JSON)</label>
          <textarea
            value={questionsText}
            onChange={(e) => setQuestionsText(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 h-48"
            placeholder={`[
  {
    "id": "1",
    "question": "¿Pregunta?",
    "type": "multiple",
    "options": ["A) Opción 1", "B) Opción 2", "C) Opción 3"],
    "correctAnswer": "A",
    "explanation": "Explicación"
  }
]`}
          />
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Formato JSON:</strong> Cada pregunta debe tener id, question, type, options (array), correctAnswer y
            explanation.
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">O sube un archivo JSON</label>
          <input
            type="file"
            accept=".json"
            onChange={handleFileUpload}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
        </div>
      </div>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

      <div className="flex gap-4">
        <Button
          onClick={handleSubmit}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Agregar Cuestionario
        </Button>
        <Button
          onClick={onClose}
          className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 py-3 rounded-lg font-semibold"
        >
          Cancelar
        </Button>
      </div>
    </Card>
  )
}
