import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css' 
 
const profiles= [{
    nom: "federico",
    age: "32",
    profession: "professional football player"
  },
  {
    nom: "john",
    age: "25",
    profession: "professeur"
  },
  {
    nom: "mathew",
    age: "28",
    profession: "avocat"
  }]

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 1200,
    inStock: true,
  },
  {
    id: 2,
    name: "Phone",
    price: 800,
    inStock: false,
  },
  {
    id: 3,
    name: "Headphones",
    price: 150,
    inStock: true,
  },
  {
    id: 4,
    name: "Keyboard",
    price: 100,
    inStock: true,
  },
  {
    id: 5,
    name: "Mouse",
    price: 50,
    inStock: false,
  }
];

function ProductList({products,handlePanier}){
  return (
    <div className='flex flex-col gap-4 justify-center items-center'>
      {products.map(product => <Product key={product.id} id={product.id} name={product.name} price={product.price} handlePanier={handlePanier}/>)}
    </div>
  )
}

function Product({id,name,price,handlePanier}){
  return (
        <div className='w-full p-4 flex items-center gap-4 rounded-xl bg-amber-100'>
      <p>{id}</p>
      <p>{name}</p>
      <p>{price}</p>
      <button onClick={() => handlePanier()} className='bg-green-400 p-2 rounded-xl cursor-pointer'>Ajouter au panier</button>
    </div>
  )
}

function Panier({total}){
  return(
    <h2>
    Total products in the cart:  {total}
    </h2>
  )
}

function UserProfile({nom,age,profession}){
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div className="flex flex-col gap-4 w-full p-8 justify-center items-center bg-blue-100 rounded-full">
      <p className="font-bold">{nom}</p>
      <p className="font-bold">{age}</p>
      <p className="font-bold">{profession}</p>
      <button onClick={() => setIsLiked(prev => !prev)} className='text-white p-2 bg-blue-900 cursor-pointer rounded-xl'>{isLiked ? "Unlike" : "Like"}</button>
    </div>
  )
}

function App1() {
  const [bg, setBg] = useState("")


  return (
    <div class={`min-h-screen flex flex-col justify-center gap-16 items-center ${bg}`}>
      <button onClick={ () => setBg("bg-blue-100")} className="flex justify-center items-center w-32 p-4 bg-blue-300 rounded-xl cursor-pointer">Bleu</button>
      <button onClick={ () => setBg("bg-red-100")} className="flex justify-center items-center w-32 p-4 bg-red-500 rounded-xl cursor-pointer">Rouge</button>
      <button onClick={ () => setBg("bg-green-100")} className="flex justify-center items-center w-32 p-4 bg-green-300 rounded-xl cursor-pointer">Vert</button>
    </div>
  )

}

function App2(){
    return (
    <div className='min-h-screen flex flex-col gap-8 justify-center items-center mx-4'>
      {profiles.map(profile => <UserProfile nom={profile.nom} age={profile.age} profession={profile.profession} />)}
    </div>
  )
}

function App3(){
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

function App(){
  const [total, setTotal] = useState(0)
  function handlePanier(){
    setTotal(prev => prev+1)
  }

  return(
    <div className='min-h-screen flex flex-col justify-center gap-16 items-center'>
      <ProductList products={products} handlePanier={handlePanier} />
      <Panier total={total} />
    </div>
  )
}


export default App
