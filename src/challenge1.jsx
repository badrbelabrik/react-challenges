function App() {
  const [bg, setBg] = useState("")


  return (
    <div class={`min-h-screen flex flex-col justify-center gap-16 items-center ${bg}`}>
      <button onClick={ () => setBg("bg-blue-100")} className="flex justify-center items-center w-32 p-4 bg-blue-300 rounded-xl cursor-pointer">Bleu</button>
      <button onClick={ () => setBg("bg-red-100")} className="flex justify-center items-center w-32 p-4 bg-red-500 rounded-xl cursor-pointer">Rouge</button>
      <button onClick={ () => setBg("bg-green-100")} className="flex justify-center items-center w-32 p-4 bg-green-300 rounded-xl cursor-pointer">Vert</button>
    </div>
  )

}