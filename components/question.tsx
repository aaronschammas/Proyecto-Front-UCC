"use client"

import type { Question as QuestionType } from "@/types/quiz"

interface QuestionProps {
  question: QuestionType
  selectedAnswer: string | undefined
  onAnswer: (answer: string) => void
}

export default function Question({ question, selectedAnswer, onAnswer }: QuestionProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h2>

      <div className="space-y-3">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => onAnswer(option)}
            className={`w-full p-4 rounded-lg border-2 transition font-semibold text-left ${
              selectedAnswer === option
                ? "border-blue-600 bg-blue-50 text-blue-900"
                : "border-gray-200 bg-gray-50 text-gray-900 hover:border-blue-300"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}
