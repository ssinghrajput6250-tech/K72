import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottom = () => {
  return (
    <div className='font-[font2] flex items-center font-light justify-center gap-3  '>
      <p className='lg:w-80 w-90 absolute right-10 lg:right-10 lg:bottom-30 leading-tight   bottom-15   '>K72 is an agency that builds brands from every angle. Today, tomorrow and years from now. We think the best sparks fly when comfort zones get left behind and friction infuses our strategies, brands and communications with real feeling. We’re transparent, honest and say what we mean, and when we believe in something, we’re all in.</p>
      <Link className='   text-[6.5vw] uppercase leading-[6vw] border-2 lg:border-4 lg: border-white rounded-full lg:px-10  lg:pt-3 px-3 pt-1  hover:text-yellow-200  hover:border-yellow-200  ' 
      to='/projects'>work</Link>
      <Link className= '  text-[6.5vw] uppercase leading-[6vw] lg:border-4  border-2 lg: border-white rounded-full lg:px-9  lg:pt-3 px-2 pt-1   hover:text-yellow-200  hover:border-yellow-200 '
       to='/agence'>Agency</Link>
    </div>
  )
}

export default HomeBottom
