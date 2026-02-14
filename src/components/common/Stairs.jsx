import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
 import  { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const Stairs = (props) => {
 

    const pageRef = useRef(null)

     const currentPath =useLocation().pathname
      const stairParentRef = useRef(null)

  useGSAP(function (){

    const tl = gsap.timeline()
    tl.to(stairParentRef.current,{
        display:'block',
    })
    tl.from('.stair' , {
      height:0, 
      duration:2,
      stagger:{
        amount: -0.3
      }


    }) 
    tl.to('.stair' ,{
      y:'100%',
      duration:1,
    
      stagger:{
        amount: -0.1
      }

    })
    tl.to(stairParentRef.current ,{
      display:'none'
    })
     tl.to('.stair' ,{
      y:'0%',
     })


      gsap.from(pageRef.current,{
        opacity:0 ,
        delay:1.4, 
        scale:1.2
      })
  } , [currentPath])
 

  return (
      <div>

        

        <div ref={stairParentRef} className='h-screen w-full  fixed z-20 top-0 '>
         
         <div className='h-full w-full flex  '>
           <div className=' stair h-full w-1/5 bg-black'>  </div>
           <div className=' stair h-full w-1/5 bg-black'>  </div>  
           <div className=' stair h-full w-1/5 bg-black'> </div>
           <div className=' stair h-full w-1/5 bg-black'> </div>       
           <div className=' stair h-full w-1/5 bg-black'> </div>
         </div>
         </div>

        <div  ref={pageRef}> 
              {props.children}
        </div>
        </div>

      )
}


export default Stairs
