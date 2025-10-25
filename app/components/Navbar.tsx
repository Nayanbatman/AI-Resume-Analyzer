import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='flex items-center justify-between px-8 py-4 bg-white/10 backdrop-blur-md rounded-full'>
      {/* Left side - Logo */}
      <p className='text-2xl font-bold text-gradient'>RESUMIND</p>

      {/* Right side - Upload button */}
      <Link to="/upload" className="primary-button w-fit">
        Upload Resume
      </Link>
    </nav>
  )
}

export default Navbar
