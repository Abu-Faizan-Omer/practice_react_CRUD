import { useEffect, useState } from "react"
import data from "./data"

const fakefetch=()=>{
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(data)
    },1000)
  })
}

function App() {
const[name,setName]=useState("")
const[email,setEmail]=useState("") 
const[user,setuser]=useState([])
const [loading,setLoading]=useState(true)
const[editingId,setEditingId]=useState(null)

//time will take 3 sec
useEffect(()=>{
  const fetch=async()=>{
    setLoading(true)
    const alldata=await fakefetch()
    setuser(alldata)
    setLoading(false)
  }
  fetch()
},[])

// sirf normal id store kane ke liye 1,2,3,4
const calcuateId=(user)=>{
  if(user.length===0 )return 1
  const maxId=Math.max(...user.map((u)=>u.id))
  return maxId+1
}

const handlesubmit=(e)=>{
  e.preventDefault()

  if(editingId==null)
  {
    const create={
    id:calcuateId(user),
    name,
    email
  }
  console.log("create----",create)
  setuser([create,...user])
  
  }
  else
    {
    const updateduser=user.map((u)=>{
     return u.id==editingId ? {...u,name,email} : u
    })
    setuser(updateduser);
    setEditingId(null);
  }

  setName("")
  setEmail("")
}

//////           DELETEEEEee       /////////////
const handleDelete=(id)=>{
  console.log("deleted")
  setuser(user.filter((u) => u.id !== id))
}
////     EDIT      ///////////
const handleEdit=(user)=>{
  console.log("EDit")
  setEditingId(user.id);    //id pass kar rahe hai taake sahi id mile
  setName(user.name)    //automatic form fill
  setEmail(user.email)    //automatic form fill
  
}
//first time me ye dikhega jb tak timer complete na ho

if(loading){
  return<h1>Data is loading from Local file...</h1>
}

  return (
   <>
   <h1 style={{color:"red"}}>CRUD Operation</h1>
   <div>
    <form onSubmit={handlesubmit}>
      Name:<input type="text" name="name" value={name} 
      onChange={(e)=>setName(e.target.value)}/>
      <br /><br />

        Email:<input type="text" name="email" value={email} 
        onChange={(e)=>setEmail(e.target.value)}/>
        <br />

       <button type="submit">
          {editingId === null ? "Add" : "Update"}   {/*conditional button*/ }
      </button>
    </form>
   </div>

   <div>
    <h2>DATA({user.length})</h2>
    {user.length==0 ? (
      <p>No user found</p>
    ):(
      user.map((item)=>{
        return<div key={item.id}>
            <h4>{item.name}--{item.email}</h4>
            
            <button onClick={()=>handleEdit(item)} >Edit</button>

            <button onClick={()=>handleDelete(item.id)}>Delete</button>
        </div>
      })
    )}
   </div>
   </>
  )
}

export default App
