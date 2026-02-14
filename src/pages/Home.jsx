import React from 'react'
import Video from '../components/home/Video'
import HomeBottom from '../components/home/HomeBottom'
import HomeHero from '../components/home/HomeHero'

const Home = () => {
  return (
    <div>
    <div className='h-screen w-screen bg-red-600 fixed  '>
        <Video />
    </div>
    <div className='h-screen w-screen relative flex flex-col justify-between overflow-hidden  '>
     
            <HomeHero />
            <HomeBottom />

  
    </div>
    </div>
  )
}

export default Home
