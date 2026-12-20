import React from 'react'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'
import { styles } from '../styles'
import { services } from '../constants'
import { fadeIn, textVariant } from "../utils/motion"
import { SectionWrapper } from '../hoc'



const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div variants={fadeIn("right", "spring", 0.5 * index, 0.75)} className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
       <div options={{
        max:45,
        scale:1,
        speed:450
       }} className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'>

       <img src={icon} alt={title} className='w-16 h-16 object-contain'/>
       <h3 className='text-white text-[20px] font-bold text-center'>{title}</h3>

       </div>


      </motion.div>
    </Tilt>
  )
}

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()} >
        <p className={styles.sectionSubText}>
          Introduction
        </p>
        <h2 className={styles.sectionHeadText}>
          Overview
        </h2>
      </motion.div>
      <motion.p variants={fadeIn("", "", 0.1, 1)} className='mt-4 text-secondary text-[17px max-w-3xl leading-[30px]'>
     I'm a Software Developer passionate about building meaningful technology and solving real-world problems through code. With a foundation in Python, JavaScript, and modern web technologies, I enjoy developing responsive applications, designing efficient backend systems, and creating seamless user experiences.

I believe great software is built through curiosity, problem-solving, and continuous learning. From software engineering and data structures to exploring emerging fields like Artificial Intelligence, I'm always eager to expand my knowledge and turn innovative ideas into practical solutions through clean, efficient, and scalable code.
      
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index}{...service} />
        ))

        }

      </div>

    </>
  )
}

export default SectionWrapper( About, "about")