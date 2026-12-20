import { motion } from "framer-motion"
import { photo } from "../assets"
import { styles } from "../styles"
import { ComputersCanvas } from "./canvas"

const Hero = () => {
  return (

    <section className="relative w-full h-screen mx-auto">
      <div className=" md:hidden   absolutep-2 w-full  mt-[70px] absolute ">
        <div className="w-[350px] h-[64px] rounded-3xl flex justify-center items-start p-2 ">
          <motion.dev
            animate={{
              x: [0, 24, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: 'loop'
            }}
            className="text-[#915eff]"
          >For 3D experience open in computer</motion.dev>
         
        </div>
      </div>
      <div className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>Hi, I'm <span className="text-[#4f2c99]">Devang</span></h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            I'm a Software Developer <br className="sm:block hidden" /> who turns complex problems into practical solutions.
          </p>
        </div>

      </div>
      <div className="md:hidden   absolute ml-[75px] mt-[300px]">
        <img src={photo} />
      </div>
      <div className="hidden md:block h-[100vh]" >
        <ComputersCanvas />
      </div>
      <div className="absolute hidden  xs:bottom-10 bottom-5 w-full md:flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2 ">
            <motion.dev
              animate={{
                y: [0, 24, 0]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop'
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>

      </div>
    </section>
  )
}

export default Hero