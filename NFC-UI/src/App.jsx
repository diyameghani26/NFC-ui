import React from 'react'
import Left from './Components/Left.jsx'
import Right from './Components/Right.jsx'

const App = () => {
  return (
    <div className='h-screen w-full bg-black text-white flex flex-row font-[MyFont] '>
     <Left/>
     <Right/>
    </div>
  )
}

export default App

