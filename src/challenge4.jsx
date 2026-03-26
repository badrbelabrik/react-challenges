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