                             
import heroImage from "../assets/hero-image.png";
import { motion } from "framer-motion";

const Hero = () => {
  return (


<section className="w-full min-h-screen flex items-center">
  <div className="max-w-7xl mx-auto w-full px-6 py-16 grid grid-cols-1 md:grid-cols-2 items-center gap-12">

    {/* Left Content - Pop Up */}
    <motion.div
      className="flex flex-col items-start gap-6"
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      <span className="uppercase tracking-[0.2em] text-sm font-semibold text-accent2">
        UI/UX Designer & Web Developer
      </span>

      <h1 className="text-5xl md:text-7xl font-bold leading-tight text-textdark">
        Designing
        <span className="text-accent2"> Digital </span>
        Experiences.
      </h1>

      <p className="text-lg md:text-xl text-textdark/60 max-w-lg">
        I create modern, meaningful, and user-friendly digital
        experiences that help brands stand out.
      </p>

      <div className="flex flex-wrap gap-4 pt-3">
        <a
          href="#projects"
          className="px-8 py-3 rounded-full bg-textdark text-white font-semibold hover:bg-accent hover:text-textdark transition duration-500 hover:scale-105"
        >
          View Projects
        </a>

        {/* <a
          href="#contact"
          className="px-8 py-3 rounded-full border border-textdark text-textdark font-semibold hover:bg-textdark hover:text-white transition duration-500 hover:scale-105"
        >
          Contact Me
        </a> */}
      </div>
    </motion.div>

    {/* Right Image - Slide From Right */}
    <motion.div
      className="w-full"
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        duration: 1,
        ease: "easeOut",
        delay: 0.2,
      }}
    >
      <img
        src={heroImage}
        alt="Featured web design project"
        className="w-full h-87.5 md:h-137.5 object-cover"
      />
    </motion.div>

  </div>
</section>










    // <section className="w-full min-h-screen flex items-center">
    //   <div className="max-w-7xl mx-auto w-full px-6 py-16 grid grid-cols-1 md:grid-cols-2 items-center gap-12">

    //     {/* Hero Content */}
    //     <div className="flex flex-col items-start gap-6">
    //       <span className="uppercase tracking-[0.2em] text-sm font-semibold text-accent2">
    //         UI/UX Designer & Web Developer
    //       </span>

    //       <h1 className="text-5xl md:text-7xl font-bold leading-tight text-textdark">
    //         Designing
    //         <span className="text-accent2"> Digital </span>
    //         Experiences.
    //       </h1>

    //       <p className="text-lg md:text-xl text-textdark/60 max-w-lg">
    //         I create modern, meaningful, and user-friendly digital
    //         experiences that help brands stand out.
    //       </p>

    //       <div className="flex flex-wrap gap-4 pt-3">
    //         <a
    //           href="#projects"
    //           className="px-8 py-3 rounded-full bg-textdark text-white font-semibold hover:bg-accent hover:text-textdark transition duration-500 hover:scale-105"
    //         >
    //           View Projects
    //         </a>

    //         <a
    //           href="#contact"
    //           className="px-8 py-3 rounded-full border border-textdark text-textdark font-semibold hover:bg-textdark hover:text-white transition duration-500 hover:scale-105"
    //         >
    //           Contact Me
    //         </a>
    //       </div>
    //     </div>

    //     {/* Hero Image */}
    //     <div className="w-full">
    //       <img
    //         src={heroImage}
    //         alt="Featured web design project"
    //         className="w-full h-87.5 md:h-137.5 object-cover "
    //       />
    //     </div>

    //   </div>
    // </section>
  );
};

export default Hero;