
import project1 from "../assets/project-1.png";
import project2 from "../assets/project-2.png";
import project3 from "../assets/project-3.png";
import { motion } from "framer-motion";

const FeaturedProjects = () => {
  return (

<section className="w-full py-20 px-6">
  <div className="max-w-7xl mx-auto">

    {/* Section Heading - Pop Up */}
    <motion.div
      className="mb-10"
      initial={{ opacity: 0, scale: 0.8, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      <span className="text-accent2 uppercase tracking-widest font-semibold">
        Selected Work
      </span>

      <h2 className="text-4xl md:text-6xl font-bold text-textdark mt-3">
        Featured Projects
      </h2>
    </motion.div>

    <div className="grid grid-cols-1 grid-rows-2 md:grid-cols-2 gap-6">

      {/* Main Project - Slide From Left */}
      <motion.div
        className="relative group overflow-hidden rounded-2xl min-h-100] md:min-h-150"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
          delay: 0.1,
        }}
      >
        <img
          src={project1}
          alt="Featured project"
          className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />

        <div className="absolute bottom-0 p-8 text-white">
          <p className="text-sm uppercase tracking-widest">
            Featured Project
          </p>
          <h3 className="text-3xl font-bold mt-2">
            Project One
          </h3>
        </div>
      </motion.div>

      {/* Side Projects */}
      <div className="grid grid-rows-2 gap-6">

        {/* Project Two - Slide From Right */}
        <motion.div
          className="relative group overflow-hidden rounded-2xl min-h-70"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
            delay: 0.2,
          }}
        >
          <img
            src={project2}
            alt="Second project"
            className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-t from-black/70 to-transparent" />

          <div className="absolute bottom-0 p-6 text-white">
            <h3 className="text-2xl font-bold">
              Project Two
            </h3>
          </div>
        </motion.div>

        {/* Project Three - Slide From Right */}
        <motion.div
          className="relative group overflow-hidden rounded-2xl min-h-70"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
            delay: 0.4,
          }}
        >
          <img
            src={project3}
            alt="Third project"
            className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />

          <div className="absolute bottom-0 p-6 text-white">
            <h3 className="text-2xl font-bold">
              Project Three
            </h3>
          </div>
        </motion.div>

      </div>
    </div>
  </div>
</section>



    // <section id="featured" className="w-full py-20 px-6">
    //   <div className="max-w-7xl mx-auto">

    //     <div className="mb-10">
    //       <span className="text-accent uppercase tracking-widest font-semibold">
    //         Selected Work
    //       </span>

    //       <h2 className="text-4xl md:text-6xl font-bold text-textdark mt-3">
    //         Featured Projects
    //       </h2>
    //     </div>

    //     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    //       {/* Main Project */}
    //       <div className="relative group overflow-hidden rounded-2xl min-h-[400px] md:min-h-[600px]">
    //         <img
    //           src={project1}
    //           alt="Featured project"
    //           className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
    //         />

    //         <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

    //         <div className="absolute bottom-0 p-8 text-white">
    //           <p className="text-sm uppercase tracking-widest">
    //             Featured Project
    //           </p>
    //           <h3 className="text-3xl font-bold mt-2">
    //             Project One
    //           </h3>
    //         </div>
    //       </div>

    //       {/* Side Projects */}
    //       <div className="grid grid-rows-2 gap-6">

    //         <div className="relative group overflow-hidden rounded-2xl min-h-[280px]">
    //           <img
    //             src={project2}
    //             alt="Second project"
    //             className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
    //           />

    //           <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

    //           <div className="absolute bottom-0 p-6 text-white">
    //             <h3 className="text-2xl font-bold">
    //               Project Two
    //             </h3>
    //           </div>
    //         </div>

    //         <div className="relative group overflow-hidden rounded-2xl min-h-[280px]">
    //           <img
    //             src={project3}
    //             alt="Third project"
    //             className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
    //           />

    //           <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

    //           <div className="absolute bottom-0 p-6 text-white">
    //             <h3 className="text-2xl font-bold">
    //               Project Three
    //             </h3>
    //           </div>
    //         </div>

    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
};

export default FeaturedProjects;
