
import aboutImage from "../assets/about-image.jpg";
import { techStack } from "../data/techStack";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const About = () => {
  return (

<section id="about" className="w-full py-24 px-6">
  <div className="max-w-7xl mx-auto">

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

      {/* Image - Slide From Left */}
      <motion.div
        className="overflow-hidden rounded-2xl"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
        }}
      >
        <img
          src={aboutImage}
          alt="Zandro - UI/UX Designer and Web Developer"
          className="w-full h-100 md:h-150 object-cover transition duration-500 hover:scale-105"
        />
      </motion.div>

      {/* Content - Pop Up */}
      <motion.div
        className="flex flex-col items-start"
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          delay: 0.2,
        }}
      >

        <span className="text-accent2 uppercase tracking-widest font-semibold">
          Get to Know Me
        </span>

        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-textdark mt-4 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Turning Ideas Into
          <span className="text-accent2"> Digital Experiences.</span>
        </motion.h2>

        {/* First Paragraph */}
        <motion.p
          className="text-textdark/60 text-lg mt-6 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Hi, I'm Zandro! I'm a UI/UX and Web Designer passionate
          about creating meaningful, visually engaging, and
          user-friendly digital experiences.
        </motion.p>

        {/* Second Paragraph */}
        <motion.p
          className="text-textdark/60 text-lg mt-4 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          I enjoy combining creativity and technology to transform
          ideas into functional websites that look great and
          provide a great user experience.
        </motion.p>

        {/* Tools */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <h3 className="text-xl font-bold text-textdark mb-5">
            Technologies I Work With
          </h3>

          <div className="flex flex-wrap gap-6">
            {techStack.map((tech, index) => {
              const Icon = tech.icon;

              return (
                <motion.div
                  key={tech.name}
                  title={tech.name}
                  className="group"
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <Icon
                    className="text-4xl transition duration-300 group-hover:scale-125"
                    style={{ color: tech.color }}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Contact Button */}
        <motion.a
          href="#contact"
          className="mt-10 px-8 py-3 rounded-full bg-textdark text-white font-semibold hover:bg-accent hover:text-textdark transition"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.7,
            delay: 0.7,
            ease: "easeOut",
          }}
        >
          Let's Work Together
        </motion.a>

      </motion.div>
    </div>
  </div>
</section>



    // <section id="about" className="w-full py-24 px-6">
    //   <div className="max-w-7xl mx-auto">

    //     <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

    //       {/* Image */}
    //       <div className="overflow-hidden rounded-2xl">
    //         <img
    //           src={aboutImage}
    //           alt="Zandro - UI/UX Designer and Web Developer"
    //           className="w-full h-100] md:h-150 object-cover transition duration-500 hover:scale-105"
    //         />
    //       </div>

    //       {/* Content */}
    //       <div className="flex flex-col items-start">

    //         <span className="text-accent uppercase tracking-widest font-semibold">
    //           Get to Know Me
    //         </span>

    //         <h2 className="text-4xl md:text-6xl font-bold text-textdark mt-4 leading-tight">
    //           Turning Ideas Into
    //           <span className="text-accent"> Digital Experiences.</span>
    //         </h2>

    //         <p className="text-textdark/60 text-lg mt-6 leading-relaxed">
    //           Hi, I'm Zandro! I'm a UI/UX and Web Designer passionate
    //           about creating meaningful, visually engaging, and
    //           user-friendly digital experiences.
    //         </p>

    //         <p className="text-textdark/60 text-lg mt-4 leading-relaxed">
    //           I enjoy combining creativity and technology to transform
    //           ideas into functional websites that look great and
    //           provide a great user experience.
    //         </p>

    //         {/* Tools */}
    //         <div className="mt-10">
    //           <h3 className="text-xl font-bold text-textdark mb-5">
    //             Technologies I Work With
    //           </h3>

    //           <div className="flex flex-wrap gap-6">
    //             {techStack.map((tech) => {
    //               const Icon = tech.icon;

    //               return (
    //                 <div
    //                   key={tech.name}
    //                   title={tech.name}
    //                   className="group"
    //                 >
    //                   <Icon
    //                     className="text-4xl transition duration-300 group-hover:scale-125"
    //                     style={{ color: tech.color }}
    //                   />
    //                 </div>
    //               );
    //             })}
    //           </div>
    //         </div>

    //         {/* Contact Button */}
    //         <a
    //           href="#contact"
    //           className="mt-10 px-8 py-3 rounded-full bg-textdark text-white font-semibold hover:bg-accent hover:text-textdark transition"
    //         >
    //           Let's Work Together
    //         </a>

    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
};

export default About;
