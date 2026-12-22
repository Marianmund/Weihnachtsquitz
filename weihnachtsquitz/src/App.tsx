import './App.css'
import QuizContainer from './QuizContainer'

function App() {
  return (
    <div className="h-dvh w-screen overflow-hidden bg-[url(background.jpg)] bg-cover">
      <div className="h-full w-full overflow-hidden bg-black/30 text-white">
      <QuizContainer />
      </div> 
    </div>
    
  )
}

export default App
