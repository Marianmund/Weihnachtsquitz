import { useEffect, useState } from "react"

type QuizQuestion = {
    id: number
    question: string
    options: string[]
    answer: string
}

type AnswerFeedback = {
    result: "correct" | "incorrect"
}

const QuizList: QuizQuestion[] = [
    {
id: 1,
question: "Wie viele Lieder haben die 5. Klässler beim Weihnachtskonzert gesungen ?" ,
options: ["5","2","7","4"] ,
answer: "4"
},
{
id: 2,
question: "Was für ein Lied haben alle am Ende vom Weihnachtskonzert gesungen ?" ,
options: ["O du fröhliche","Last Christmas","Blessed be the name of the Lord","Driving Home for Christmas"] ,
answer: "O du fröhliche"
},
{
id: 3,
question: "Welches Lied hat der Stufenchor der Q1 als erstes gesungen?" ,
options: ["Blessed be the name of the lord","Believe","He ain't heavy He's my brother","Hard Times"] ,
answer: "He ain't heavy He's my brother"
},
 
{
  id: 4,
  question: "Wie viele Rentiere ziehen den Schlitten des Weihnachtsmanns laut dem bekannten Lied ?",
  options: ["6","7","8","9"] ,
  answer: "8"
},
{
  id: 5,
  question: "Welches Rentier hat eine rot leuchtende Nase ?",
  options: ["Blitzen","Rudolph","Comet","Dasher"] ,
  answer: "Rudolph"
},
{
  id: 6,
  question: "Wie heißt der erste Adventssonntag im Kirchenjahr ?",
  options: ["Beginn der Fastenzeit","Beginn des neuen Kirchenjahres","Ende der Weihnachtszeit","Tag der Heiligen Drei Könige"] ,
  answer: "Beginn des neuen Kirchenjahres"
},
{
  id: 7,
  question: "Wie viele Kerzen hat ein klassischer Adventskranz ?",
  options: ["2","3","4","5"] ,
  answer: "4"
},
{
  id: 8,
  question: "In welcher Stadt wurde Jesus laut der Weihnachtsgeschichte geboren ?",
  options: ["Nazareth","Jerusalem","Bethlehem","Jericho"] ,
  answer: "Bethlehem"
},
{
  id: 9,
  question: "Welches Gewürz ist typisch für Lebkuchen und Spekulatius ?",
  options: ["Safran","Zimt","Curry","Kurkuma"] ,
  answer: "Zimt"
},
{
  id: 10,
  question: "Welcher Tag ist in Deutschland der 6. Dezember ?",
  options: ["Heiligabend","Nikolaustag","Silvester","Dreikönigstag"] ,
  answer: "Nikolaustag"
},
{
  id: 11,
  question: "Aus welchem Land stammt der Brauch des Weihnachtsbaums ursprünglich im modernen Sinn ?",
  options: ["Schweden","Deutschland","USA","Frankreich"] ,
  answer: "Deutschland"
},
 
{
  id: 12,
  question: "Was legten die Hirten dem Jesuskind in der Krippe als Lager unter ?",
  options: ["Moos","Stroh","Wolle","Sand"] ,
  answer: "Stroh"
},
{
  id: 13,
  question: "Welche Pflanze wird zu Weihnachten oft als roter Zimmerstern verschenkt ?",
  options: ["Weihnachtsstern","Tulpe","Sonnenblume","Lavendel"] ,
  answer: "Weihnachtsstern"
},
{
  id: 14,
  question: "Welches Gebäck gehört traditionell zur Dresdner Weihnachtszeit ?",
  options: ["Croissant","Christstollen","Berliner","Brezeln"] ,
  answer: "Christstollen"
},
{
  id: 15,
  question: "Wie heißt der grüne Griesgram aus dem bekannten Weihnachtsfilm ?",
  options: ["Scrooge","Grinch","Krampus","Jack Frost"] ,
  answer: "Grinch"
},
{
  id: 16,
  question: "Was öffnet man an jedem Tag vom 1. bis zum 24. Dezember ?",
  options: ["Adventskalender","Sparbuch","Tagebuch","Kochbuch"] ,
  answer: "Adventskalender"
},
{
  id: 17,
  question: "Welches Getränk wird auf Weihnachtsmärkten besonders häufig warm getrunken ?",
  options: ["Eistee","Glühwein","Apfelschorle kalt","Buttermilch"] ,
  answer: "Glühwein"
},
{
  id: 18,
  question: "Welche Nüsse werden zu Weihnachten besonders oft geröstet und gegessen ?",
  options: ["Erdnüsse und Walnüsse","Haselnüsse und Pistazien","Maronen und Walnüsse","Cashews und Pekannüsse"] ,
  answer: "Maronen und Walnüsse"
},
{
  id: 19,
  question: "Wie nennt man den Brauch, an dem sich Freunde gegenseitig Wichtelgeschenke geben ?",
  options: ["Schrottwichteln","Ostereiersuche","Maibaumsetzen","Kürbisschnitzen"] ,
  answer: "Schrottwichteln"
},
{
  id: 20,
  question: "Welches Instrument spielt man häufig zu 'Ihr Kinderlein, kommet' ?",
  options: ["Schlagzeug","Blockflöte","E-Gitarre","Saxophon"] ,
  answer: "Blockflöte"
},
{
  id: 21,
  question: "Was steht traditionell unter dem Weihnachtsbaum ?",
  options: ["Geschenke","Gartengeräte","Fahrräder","Regenschirme"] ,
  answer: "Geschenke"
},
{
  id: 22,
  question: "Wie nennt man den Stern, der den Weisen aus dem Morgenland den Weg wies ?",
  options: ["Polarstern","Stern von Bethlehem","Morgenstern","Komet Halley"] ,
  answer: "Stern von Bethlehem"
},
{
  id: 23,
  question: "Welche Frucht wird zu Weihnachten oft mit Nelken gespickt als Duftkugel genutzt ?",
  options: ["Banane","Orange","Kiwi","Birne"] ,
  answer: "Orange"
},
{
  id: 24,
  question: "Welcher Tag ist in Deutschland der zweite Weihnachtsfeiertag ?",
  options: ["24. Dezember","25. Dezember","26. Dezember","27. Dezember"] ,
  answer: "26. Dezember"
},
{
  id: 25,
  question: "Was hängt man in vielen Familien als Dekoration an den Kamin oder das Fenster ?",
  options: ["Weihnachtsstrumpf","Sonnenhut","Badehandtuch","Gummistiefel"] ,
  answer: "Weihnachtsstrumpf"
},
{
  id: 26,
  question: "Wie lautet der englische Name für den Weihnachtsmann ?",
  options: ["Easter Bunny","Santa Claus","Tooth Fairy","Cupid"] ,
  answer: "Santa Claus"
},
{
  id: 27,
  question: "Welcher Baum wird in Deutschland am häufigsten als Weihnachtsbaum genutzt ?",
  options: ["Nordmanntanne","Obstmanntanne","Birke","Buche"] ,
  answer: "Nordmanntanne"
},
{
  id: 28,
  question: "Welche Figur bringt in Schweden traditionell die Weihnachtsgeschenke ?",
  options: ["Jultomten","Babar","Asterix","Pinocchio"] ,
  answer: "Jultomten"
},
{
  id: 29,
  question: "Wie viele Tage dauert die Adventszeit maximal ?",
  options: ["21 Tage","24 Tage","28 Tage","31 Tage"] ,
  answer: "28 Tage"
},
{
  id: 30,
  question: "Welches Tier fehlt meist nicht in einer klassischen Weihnachtskrippe ?",
  options: ["Esel","Kuh","Schwein","Koala"] ,
  answer: "Esel"
},
{
  id: 31,
  question: "Wie heißt der berühmte Junge, der in 'Kevin – Allein zu Haus' zu Weihnachten allein bleibt ?",
  options: ["Kevin McCallister","Kevin McAlly","Max Mustermann","Leo Berger"] ,
  answer: "Kevin McCallister"
},
{
  id: 32,
  question: "Aus welchem Material bestehen traditionelle Weihnachtskugeln oft ?",
  options: ["Glas","Gummi","Pappe","Ton"] ,
  answer: "Glas"
},
{
  id: 33,
  question: "Welches Fest schließt sich direkt an die Weihnachtszeit an ?",
  options: ["Pfingsten","Silvester","Ostern","Himmelfahrt"] ,
  answer: "Silvester"
},
{
  id: 34,
  question: "Welche Dekoration glitzert in dünnen Streifen am Weihnachtsbaum ?",
  options: ["Lametta","Korken","Konfetti"," Strohhalme"] ,
  answer: "Lametta"
},
{
  id: 35,
  question: "Welches Gebäck wird zu Weihnachten in Deutschland oft in Stern-, Herz- und Kreisform ausgestochen ?",
  options: ["Plätzchen","Crepes","Waffeln","Pfannkuchen"] ,
  answer: "Plätzchen"
},
{
  id: 36,
  question: "Was ist heute im Gottesdienst als erstes passiert?",
  options: ["Herr Cleef hat 10 Minuten Klavier gespielt","Frau Terrodde hat mit den 5ern geschimpft","Herr Köhler hat 3 Handys eingesammelt","Der Pastor hat Herrn Cleef gesagt, dass er anfangen soll"] ,
  answer: "Der Pastor hat Herrn Cleef gesagt, dass er anfangen soll"
},
{
  id: 37,
  question: "Was hat Frau Antwerpen von ihrer Klasse als Wichtelgeschenk bekommen?",
  options: ["Büromaterial","Kreidestifte","Matcha Latte Glas","Ein Federmäppchen mit Pferden"] ,
  answer: "Matcha Latte Glas"
},


]

export default function QuizContainer() {
    const [selectedQuestionIds, setSelectedQuestionIds] = useState<number[]>([])
    const [currentQuestionId, setCurrentQuestionId] = useState<number | null>(null)
    const [sortedAnswers, setSortedAnswers] = useState<string[]>([])
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [totalCorrectAnswers, setTotalCorrectAnswers] = useState(0)
    const [quizFinished, setQuizFinished] = useState(false)
    const [feedback, setFeedback] = useState<AnswerFeedback | null>(null)
    const feedbackClass =
        feedback?.result === "correct"
            ? "bg-green-300/10"
            : feedback?.result === "incorrect"
                ? "bg-red-300/15"
                : ""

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
        setFeedback(null)
        selectCurrentQuestion(selectedIds[0])
    }

    function checkCorrectAnswer(selectedAnswer: string) {
        const currentQuestion = QuizList.find(
            (question) => question.id === currentQuestionId,
        )
        const isCorrect = currentQuestion?.answer === selectedAnswer

        if (isCorrect) {
            setTotalCorrectAnswers((total) => total + 1)
        }

        return isCorrect
    }

    function handleAnswer(selectedAnswer: string) {
        const isCorrect = checkCorrectAnswer(selectedAnswer)
        setFeedback({ result: isCorrect ? "correct" : "incorrect" })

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

    useEffect(() => {
        if (!feedback) {
            return
        }

        const timeoutId = window.setTimeout(() => setFeedback(null), 400)
        return () => window.clearTimeout(timeoutId)
    }, [feedback])

    const currentQuestion = QuizList.find(
        (question) => question.id === currentQuestionId,
    )

    if (quizFinished) {
        return (
            <div className={`h-full w-full transition-colors duration-300 ${feedbackClass}`}>
                <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center px-6 text-center">
                    <h1 className="mb-4 text-3xl font-bold">Ergebnis</h1>
                    <p className="mb-6 text-xl">
                        {totalCorrectAnswers} von {selectedQuestionIds.length} Fragen richtig
                    </p>
                    <button
                        type="button"
                        onClick={selectQuestions}
                        className="rounded-lg bg-white px-5 py-3 font-semibold transition duration-100 hover: border-white text-red-900 hover:bg-white/30 hover:text-white cursor-pointer"
                    >
                        Neues Quiz
                    </button>
                </div>
            </div>
        )
    }

    if (!currentQuestion) {
        return null
    }

    return (
        <div className={`h-full w-full transition-colors duration-300 ${feedbackClass}`}>
            <div className="mx-auto flex h-full max-w-2xl flex-col justify-center px-6 py-10">
                <div className="mb-6 flex items-center justify-between text-md">
                    <span>Frage {currentQuestionIndex + 1} von {selectedQuestionIds.length}</span>
                    <span>{totalCorrectAnswers} richtig</span>
                </div>
                <h1 className="mb-8 text-3xl font-bold">{currentQuestion.question}</h1>
                <div className="grid gap-3">
                    {sortedAnswers.map((answer) => (
                        <button
                            key={answer}
                            type="button"
                            onClick={() => handleAnswer(answer)}
                            className="rounded-lg border text-xl border-white/40 bg-white/10 px-5 py-4 text-left font-semibold transition duration-100
                            hover:bg-white hover:text-red-800 cursor-pointer"
                        >
                            {answer}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
