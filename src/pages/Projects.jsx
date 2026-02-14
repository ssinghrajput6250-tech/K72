import React, { useContext } from 'react'
import ProjectCard from '../components/projects/ProjectCard'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { NavColorContext } from '../context/NavContext'

const Projects = () => {

  // const  [navColor, setNavColor] =useContext(NavColorContext)

  const projects = [{
    image1: 'https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022',
    image2: ' https://k72.ca/images/caseStudies/OSM/thumbnailimage_OSM.jpg?w=1280&h=960&s=7a3a71e610146472e6439cc8c765fccd',
  },
  {
    image1: 'https://k72.ca/images/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail.jpg?w=1280&h=960&s=5c944bb014f8643227ad7bb117fccc14',
    image2: ' https://k72.ca/images/caseStudies/CRISIS24/crisis24_behance_1920X1200_cartes.jpg?w=1280&h=960&s=bb42c9de87442e1bffc542c332e07124',
  },
  {
    image1: ' https://k72.ca/images/caseStudies/PME-MTL/PME-MTL_Thumbnail.jpg?w=1280&h=960&s=49e3b251d0a28f1f8d40fd59517fc000',
    image2: 'https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757 '
  }]
  
 


 gsap.registerPlugin(ScrollTrigger)
  useGSAP(function(){
    gsap.from('.hero' ,{
      height:'100px',
      stagger:{
        amount:0.4
      },
      scrollTrigger:{
           trigger:'.lol',
           
           start: 'top 100%' ,
           end: 'top -130%', 
           scrub:true 
           
      }
    })
  })

  return (
    <div className='lg:p-2 p-1 '>
      <div className='     lg:pt-[33vh]'>
        <h2 className='font-[font2]    lg:text-[9vw] text-4xl  uppercase text-black'> Work</h2>
      </div>
      <div className='  grid grid-cols-1 gap-6 mb-4 lol' >

          {projects.map(function (elem ,idx) {
          return  <div key={idx} className=' hero  w-full lg:h-100  lg:gap-4 gap-2 -mt-8  flex  lg:flex-row  flex-col mb-3  '>        
          <ProjectCard image1={elem.image1}    image2={elem.image2}/>
          </div>
        })}



      </div>

    </div>
  )
}

export default Projects
