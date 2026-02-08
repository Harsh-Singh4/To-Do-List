import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'

function App() {

  return (
    <>
    <Navbar/>
    <div className='container mx-auto'>
      <div className='addTodo'>
        <h2>Add a todo</h2>
        <input type="text" name="" id="" />
        <button className='bg-violet-800 p-3 py-1 rounded-md mx-6'>Add</button>
      </div>
      <div className='bg bg-red-400'>
        <h1>Your Todos</h1>
      </div>
      <div className='todos'>
        <div className='todo flex'>
          <div className='text'>Lorem ipsum dolor sit, amet consectetur adipisicing.</div>
          <div className='buttons'>
            <button className='bg-violet-800 p-3 py-1 rounded-md mx-1'>Edit</button>
            <button className='bg-violet-800 p-3 py-1 rounded-md mx-1'>Delete </button>
          </div>
        </div>
      </div>
    </div>
       </>
  )
}

export default App
