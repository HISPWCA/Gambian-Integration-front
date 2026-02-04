import axios from "axios"
import { useEffect, useState } from "react"

function App() {
  const [programs,setPrograms]=useState([])

const loadPrograms =  () => {
  const url = 'http://localhost:8000/dhis2-programs'
axios.get(url).then(response=>{
   console.log(response.data)
  setPrograms(response?.data?.programs || [])
}).catch(error=>{
  console.error("Error fetching programs:", error)
})
}

useEffect(()=>{
  loadPrograms()
},[])

  return (
    <>
     <div >
List of the programs

<table className="bg-slate-100 w-full text-left border border-slate-300 m-4 p-2">
  <thead>
    <tr className="border border-slate-300 p-2">
      <th>Program ID</th>
      <th>Program Name</th>
      <th>Program Display Name</th>
      <th>Program Stage Name</th>
    </tr>
  </thead>
  <tbody>
    {/* Program data will be populated here */}
    {programs.map((program) => (
      <tr key={program.id} className="border hover:cursor-pointer border-slate-300 p-4 hover:bg-slate-200 text-sm">
        <td>{program.id}</td>
        <td>{program.name}</td>
        <td>{program.displayName}</td>
        <td>
          {program.programStages && program.programStages.length > 0
            ? program.programStages.map((stage) => stage.stagename).join(" | ")
            : "N/A"}
        </td>
      </tr>
    ))}
  </tbody>
</table>
     </div>
         </>
  )
}

export default App
