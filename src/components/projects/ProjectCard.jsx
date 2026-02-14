import React from 'react'

const ProjectCard = (props) => {
  return (

    <>

      <div className=' group   relative hover:rounded-[40px] transition-all rounded-none  overflow-hidden lg:w-1/2  h-full  '>
        <img className='h-full w-full  object-cover' src={props.image1} alt="" />
        <div className='opacity-0 group-hover:opacity-100 top-0 absolute bg-black/30 h-full w-full  left-0 flex items-center justify-center    '>
          <h2 className='uppercase font-[font1] text-[4vw] font-bold border 
               rounded-full text-white leading-[0.7] 
               flex items-center justify-center 
               px-[2vw] pt-[1vw] pb-[2.5vw] mb-0'>
            <span className='-mb-[2vw] '>view project</span>
          </h2>
        </div>
      </div>

      <div className=' group  relative hover:rounded-[40px] transition-all rounded-none  overflow-hidden lg:not-first-of-type:w-1/2 h-full  '>
        <img className='h-full w-full  object-cover' src={props.image2} alt="" />
        <div className='opacity-0 group-hover:opacity-100 top-0 absolute bg-black/30 h-full w-full  left-0 flex items-center justify-center    '>
          <h2 className='uppercase font-[font1] text-[4vw] font-bold border 
               rounded-full text-white leading-[0.7] 
               flex items-center justify-center 
               px-[2vw] pt-[1vw] pb-[2.5vw] mb-0'>  
            <span className='-mb-[2vw] 
  '>view project</span>
          </h2>
        </div>
      </div>
    </>


  )
}

export default ProjectCard
