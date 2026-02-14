import React, { useContext, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import {NavbarContext} from '../../context/NavContext'

const FullScreenNav = () => {
    const fullNavLinksRef = useRef(null)

  const  [navOpen, setNavOpen] =  useContext(NavbarContext)
   
  console.log(navOpen);

  const fullScreenRef = useRef(null)
  
     
  
  function gsapAnimation (){
          const tl = gsap.timeline()
        gsap.set('.stairing', { transformOrigin: "top" })
        tl.from('.stairing' , {
         scaleY:0,
          stagger:{
            amount: -0.3
          }
        }) 
        tl.from(fullNavLinksRef.current,{
            opacity:0
        })     
        tl.from('.link',{
            opacity:0,
            rotateX:90,
              stagger:{
            amount: 0.2
          }
        })

        tl.from('.navlink' ,{
            opacity:0,
        })
      }






      function gsapAnimationReverse (){ 
        const tl= gsap.timeline()
        tl.from('.link',{
            opacity:0,
            rotateX:90,
              stagger:{
            amount: 0.2
          }
        })         
        tl.from('.stairing' , { 
         scaleY:0,
          stagger:{
            amount: -0.3
          }
        }) 
        tl.from(fullNavLinksRef.current,{
            opacity:0
        })      
        tl.from('.navlink' ,{
            opacity:0,
        }) 
         tl.to('.fullscreennav',{
                display:'none',
          
            })
      }

 
      useGSAP(function(){
        if(navOpen){
            gsap.to('.fullscreennav' ,{
                display:'block '
            })
          
            gsapAnimation()
            
        }else{
            gsapAnimationReverse()
        }
        
      }  , [navOpen])
     


    return (
        <div ref={fullScreenRef}  id='fullscreennav' className=' fullscreennav hidden  h-screen  overflow-x-hidden w-full  z-50  absolute bg-black text-white'>
            <div   className='h-screen w-full fixed '>
                 <div className='h-full w-full flex  '>
           <div className=' stairing h-full w-1/5 bg-black'>  </div>
           <div className=' stairing h-full w-1/5 bg-black'>  </div>  
           <div className=' stairing h-full w-1/5 bg-black'> </div>
           <div className=' stairing h-full w-1/5 bg-black'> </div>       
           <div className=' stairing h-full w-1/5 bg-black'> </div>
         </div>
                
            </div>
                <div  ref={fullNavLinksRef} className='relative'>  
                     <div className='flex w-full justify-between items-start p-4'>
                <div className='p-3 items-center'>
                    <div className=' navlink   w-30'>
                        <svg className='  w-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                            <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                        </svg>

                    </div>
                </div>
                <div  onClick={()=>{
                    setNavOpen(false)
                }} className='h-20 w-20  relative'>
                    <div className='h-28 w-1 bg-[#D3FD50] absolute  origin-top -rotate-45  cursor-pointer'>     </div>
                    <div className='h-28 w-1 bg-[#D3FD50] absolute  origin-top rotate-45  right-0 cursor-pointer'>     </div>
                </div>
            </div>



            <div className='all-links  py-10  '>
                <div className='relative  link origin-top border-y border-gray-400 '>
                    <h1 className='font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>work</h1>
                    <div className='flex movelink absolute inset-0 top-0  '>
                        <div className='flex  moveX     items-center  bg-[#D3FD50] text-black'>
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-2  text-center justify-center '>See &nbsp;  Everything  </h2>
                            <img className=' h-20  w-60  rounded-full    shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>See &nbsp; Everything  </h2>
                            <img className='h-20     w-60 rounded-full shrink-0  ' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                        </div>

                        <div className='flex  moveX    items-center  bg-[#D3FD50] text-black'>
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-2  text-center justify-center '>See &nbsp;  Everything  </h2>
                            <img className=' h-20  w-60  rounded-full    shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>See &nbsp; Everything  </h2>
                            <img className='h-20     w-60 rounded-full shrink-0  ' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                        </div>


                    </div>
                </div>





                <div className='relative   link  origin-top border-y border-gray-400 '>
                    <h1 className='font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>Agence</h1>
                    <div className='flex movelink absolute inset-0 top-0  '>
                        <div className='flex  moveX     items-center  bg-[#D3FD50] text-black'>
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-2  text-center justify-center '>See &nbsp;  Everything  </h2>
                            <img className=' h-20  w-60  rounded-full    shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>See &nbsp; Everything  </h2>
                            <img className='h-20     w-60 rounded-full shrink-0  ' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                        </div>

                        <div className='flex  moveX    items-center  bg-[#D3FD50] text-black'>
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-2  text-center justify-center '>See &nbsp;  Everything  </h2>
                            <img className=' h-20  w-60  rounded-full    shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>See &nbsp; Everything  </h2>
                            <img className='h-20     w-60 rounded-full shrink-0  ' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                        </div>


                    </div>
                </div>



                <div className='relative   link  origin-top border-y border-gray-400 '>
                    <h1 className='font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>Blogs</h1>
                    <div className='flex movelink absolute inset-0 top-0  '>
                        <div className='flex  moveX     items-center  bg-[#D3FD50] text-black'>
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-2  text-center justify-center '>See &nbsp;  Everything  </h2>
                            <img className=' h-20  w-60  rounded-full    shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>See &nbsp; Everything  </h2>
                            <img className='h-20     w-60 rounded-full shrink-0  ' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                        </div>

                        <div className='flex  moveX    items-center  bg-[#D3FD50] text-black'>
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-2  text-center justify-center '>See &nbsp;  Everything  </h2>
                            <img className=' h-20  w-60  rounded-full    shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>See &nbsp; Everything  </h2>
                            <img className='h-20     w-60 rounded-full shrink-0  ' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                        </div>


                    </div>
                </div>




                <div className='relative   link  origin-top border-y border-gray-400 '>
                    <h1 className='font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>Contacts</h1>
                    <div className='flex movelink absolute inset-0 top-0  '>
                        <div className='flex  moveX     items-center  bg-[#D3FD50] text-black'>
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-2  text-center justify-center '>See &nbsp;  Everything  </h2>
                            <img className=' h-20  w-60  rounded-full    shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>See &nbsp; Everything  </h2>
                            <img className='h-20     w-60 rounded-full shrink-0  ' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                        </div>

                        <div className='flex  moveX    items-center  bg-[#D3FD50] text-black'>
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-2  text-center justify-center '>See &nbsp;  Everything  </h2>
                            <img className=' h-20  w-60  rounded-full    shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            <h2 className=' whitespace-nowrap font-[font2] uppercase text-[8vw] flex  leading-[0.9] pt-3  text-center justify-center '>See &nbsp; Everything  </h2>
                            <img className='h-20     w-60 rounded-full shrink-0  ' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                        </div>


                    </div>
                </div>
            </div>
                </div>
           
        </div>
    )
}

export default FullScreenNav
