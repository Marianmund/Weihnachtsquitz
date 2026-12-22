import { useEffect, useState } from "react"

type QuizQuestion = {
    id: number
    question: string
    options: string[]
    answer: string
}

const QuizList: QuizQuestion[] = [
    {
        id: 1,
        question: "Welcher Teilchenphysiker formulierte 1928 die nach ihm benannte relativistische Wellengleichung?",
        options: ["Paul Dirac", "Erwin Schrödinger", "Werner Heisenberg", "Wolfgang Pauli"],
        answer: "Paul Dirac"
    },
    {
        id: 2,
        question: "Welche Zahl ist die Basis des natürlichen Logarithmus?",
        options: ["π", "e", "φ", "√2"],
        answer: "e"
    },
    {
        id: 3,
        question: "Wer schrieb das philosophische Werk „Kritik der reinen Vernunft“?",
        options: ["Immanuel Kant", "Georg Hegel", "Friedrich Nietzsche", "Arthur Schopenhauer"],
        answer: "Immanuel Kant"
    },
    {
        id: 4,
        question: "In welchem Jahr wurde die Schlacht bei Waterloo geschlagen?",
        options: ["1805", "1812", "1815", "1819"],
        answer: "1815"
    },
    {
        id: 5,
        question: "Welche Sprache gehört zur Gruppe der baltischen Sprachen?",
        options: ["Ungarisch", "Finnisch", "Litauisch", "Estnisch"],
        answer: "Litauisch"
    },
    {
        id: 6,
        question: "Welches Element hat die Ordnungszahl 74?",
        options: ["Rhenium", "Tantal", "Wolfram", "Osmium"],
        answer: "Wolfram"
    },
    {
        id: 7,
        question: "Wie heißt der längste Knochen des menschlichen Körpers?",
        options: ["Fibula", "Tibia", "Humerus", "Femur"],
        answer: "Femur"
    },
    {
        id: 8,
        question: "Welcher Komponist hinterließ die unvollendete Sinfonie in h-Moll?",
        options: ["Gustav Mahler", "Anton Bruckner", "Franz Schubert", "Johannes Brahms"],
        answer: "Franz Schubert"
    },
    {
        id: 9,
        question: "Welcher italienische Physiker erfand die Voltasche Säule?",
        options: ["Galileo Galilei", "Alessandro Volta", "Enrico Fermi", "Guglielmo Marconi"],
        answer: "Alessandro Volta"
    },
    {
        id: 10,
        question: "Welche Konstante beschreibt das Verhältnis von Kreisumfang zu Durchmesser?",
        options: ["e", "φ", "π", "γ"],
        answer: "π"
    }
]

export default function QuizContainer() {
    const [selectedQuestionIds, setSelectedQuestionIds] = useState<number[]>([])
    const [currentQuestionId, setCurrentQuestionId] = useState<number | null>(null)
    const [sortedAnswers, setSortedAnswers] = useState<string[]>([])
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [totalCorrectAnswers, setTotalCorrectAnswers] = useState(0)
    const [quizFinished, setQuizFinished] = useState(false)

    function sortPossibleAnswers(options: string[]) {
        const sortedOptions = [...options]

        for (let index = sortedOptions.length - 1; index > 0; index -= 1) {
            const randomIndex = Math.floor(Math.random() * (index + 1))
            ;[sortedOptions[index], sortedOptions[randomIndex]] =
                [sortedOptions[randomIndex], sortedOptions[index]]
        }

        return sortedOptions
    }

    function selectCurrentQuestion(questionId: number) {
        const question = QuizList.find((item) => item.id === questionId)

        if (!question) {
            return
        }

        setCurrentQuestionId(questionId)
        setSortedAnswers(sortPossibleAnswers(question.options))
    }

    function selectQuestions() {
        const shuffledIds = QuizList.map((question) => question.id)

        for (let index = shuffledIds.length - 1; index > 0; index -= 1) {
            const randomIndex = Math.floor(Math.random() * (index + 1))
            ;[shuffledIds[index], shuffledIds[randomIndex]] =
                [shuffledIds[randomIndex], shuffledIds[index]]
        }

        const selectedIds = shuffledIds.slice(0, 10)

        setSelectedQuestionIds(selectedIds)
        setCurrentQuestionIndex(0)
        setTotalCorrectAnswers(0)
        setQuizFinished(false)
        selectCurrentQuestion(selectedIds[0])
    }

    function checkCorrectAnswer(selectedAnswer: string) {
        const currentQuestion = QuizList.find(
            (question) => question.id === currentQuestionId,
        )

        if (currentQuestion && selectedAnswer === currentQuestion.answer) {
            setTotalCorrectAnswers((total) => total + 1)
        }
    }

    function handleAnswer(selectedAnswer: string) {
        checkCorrectAnswer(selectedAnswer)

        const nextQuestionIndex = currentQuestionIndex + 1

        if (nextQuestionIndex >= selectedQuestionIds.length) {
            setCurrentQuestionId(null)
            setSortedAnswers([])
            setQuizFinished(true)
            return
        }

        setCurrentQuestionIndex(nextQuestionIndex)
        selectCurrentQuestion(selectedQuestionIds[nextQuestionIndex])
    }

    useEffect(() => {
        selectQuestions()
    }, [])

    const currentQuestion = QuizList.find(
        (question) => question.id === currentQuestionId,
    )

    if (quizFinished) {
        return (
            <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 text-center">
                <h1 className="mb-4 text-3xl font-bold">Ergebnis</h1>
                <p className="mb-6 text-xl">
                    {totalCorrectAnswers} von {selectedQuestionIds.length} Fragen richtig
                </p>
                <button
                    type="button"
                    onClick={selectQuestions}
                    className="rounded-lg bg-white px-5 py-3 font-semibold text-red-900"
                >
                    Neues Quiz
                </button>
            </div>
        )
    }

    if (!currentQuestion) {
        return null
    }

    return (
        <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-10">
            <div className="mb-6 flex items-center justify-between text-sm">
                <span>Frage {currentQuestionIndex + 1} von {selectedQuestionIds.length}</span>
                <span>{totalCorrectAnswers} richtig</span>
            </div>
            <h1 className="mb-8 text-2xl font-bold">{currentQuestion.question}</h1>
            <div className="grid gap-3">
                {sortedAnswers.map((answer) => (
                    <button
                        key={answer}
                        type="button"
                        onClick={() => handleAnswer(answer)}
                        className="rounded-lg border border-white/40 bg-white/10 px-5 py-4 text-left font-semibold transition hover:bg-white/20"
                    >
                        {answer}
                    </button>
                ))}
            </div>
        </div>
    )
}
