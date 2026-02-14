import React from 'react'


const HomeHero = () => {


  


  return (
    <div className='  text-5xl    mt-60 lg:mt-0  lg:text-9xl uppercase font-[font1]  text-center  justify-center overflow-x-hidden  lg:overflow-y-hidden gap-2 '>
        <div className=' lg:leading-[10vw]  leading-[10vw]  pt-2 '>The spark for</div>
        <div className=' lg:uppercase flex flex-row items-center justify-center leading-[10vw] lg:leading-[8vw]'>all    
          <div>
                  <video className=' h-12 lg:h-24  lg:w-52 w-30  rounded-2xl lg:rounded-full  object-cover  lg:overflow-hidden shadow-red-300 '   autoPlay loop muted src="../public/videos/69496b2d.mp4"></video>
           </div>  things
            </div>
        <div className='uppercase lg:leading-[9vw] leading-[10vw] '>creative</div>

                    
     </div>
  )
}

export default HomeHero
