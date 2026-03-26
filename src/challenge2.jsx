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

function App(){
    return (
    <div className='min-h-screen flex flex-col gap-8 justify-center items-center mx-4'>
      {profiles.map(profile => <UserProfile nom={profile.nom} age={profile.age} profession={profile.profession} />)}
    </div>
  )
}