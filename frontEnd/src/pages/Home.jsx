import React from 'react'

const Home = () => {
  let display="Home page"
  let companyname="Divin"
  let mernstack="Easy"

  const languages=["php",'javascript',"html","react","python","nodejs","Mongodb",'larvel']
  return (
    <div>
      <h1>{display}</h1>
      <p>{companyname}</p>
      {mernstack==="Easy"? <h6>Easy</h6>:<h6>Difficult</h6>}
      <ul>
        {languages.map((value,index)=>(
          <li key={index}>{value}</li>
        ))}
      </ul>
        
    </div>
  )
}

export default Home