import React from 'react'

const Navbar = () => {
  return (
    <>
    <nav className='flex justify-between bg-slate-400 text-white'>
        <div className='logo'>
            <span className='font-bold text-xl'>iTask</span>
        </div>
        <ul className="flex gap-8 mx-9">
        <li>Home</li>
        <li>Your Tasks</li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar
