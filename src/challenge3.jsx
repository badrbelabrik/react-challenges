function App(){
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState("")

  return(
    <div className='min-h-screen flex flex-col justify-center gap-16 items-center'>
      <button onClick={() => setCount(prev => {
       if (prev >= 10) {
        setMessage("count cannot be more than 10!!!");
        return prev}
        setMessage("")
        return prev+1
      })} className="text-2xl flex justify-center items-center w-32 p-4 bg-gray-200 rounded-xl cursor-pointer">+</button>
      <h2 className='font-bold text-4xl'>{count}</h2>
      <button onClick={() => setCount(prev => {
        if (prev <=0){
          setMessage("Limite cannot be less than 0 !!!")
          return prev
        }
        setMessage("")
        return prev-1
      })} className="text-2xl flex justify-center items-center w-32 p-4 bg-gray-200 rounded-xl cursor-pointer">-</button>
      <p>{message}</p>
    </div>
  )
}