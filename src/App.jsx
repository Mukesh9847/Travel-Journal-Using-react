import Header from "../component/Header"
import Entry from "../component/Entry"
import data from "./data"

export default function App(){
 
  const datas = data.map((data)=>{
    return <Entry 
        key={data.id}
        data={data}
       
       
        />
  })
  return(
    <>
        <Header />
        <main>
          {datas}
        </main>
    </>
  )
}