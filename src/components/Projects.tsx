
import { projects } from "../data/projects";
import { motion } from "framer-motion";

const Projects = () => {
  return (



    <section id="projects" className="w-full py-24 px-6">
  <div className="max-w-7xl mx-auto">

    {/* Heading */}
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">

      {/* Heading - Pop Up */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
      >
        <span className="text-accent2 uppercase tracking-widest font-semibold">
          My Portfolio
        </span>

        <h2 className="text-4xl md:text-6xl font-bold text-textdark mt-3">
          Latest Projects
        </h2>

        <p className="text-textdark/60 text-lg mt-4 max-w-xl">
          A collection of selected projects showcasing my
          creativity and development skills.
        </p>
      </motion.div>

      {/* Selected Works - Slide From Right */}
      <motion.span
        className="text-textdark/50 font-medium"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          delay: 0.2,
        }}
      >
        Selected Works / 2026
      </motion.span>

    </div>

    {/* Project Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

      {projects.map((project, index) => (
        <motion.article
          key={project.title}
          className="group"
          initial={{ opacity: 0, y: 70, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
            delay: index * 0.15,
          }}
        >

          {/* Image */}
          <a
            href={project.link}
            className="block overflow-hidden rounded-2xl bg-gray-100"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full aspect-[4/3] object-cover transition duration-500 group-hover:scale-105"
            />
          </a>

          {/* Details */}
          <div className="flex items-center justify-between mt-5">
            <span className="text-sm text-accent2 font-semibold">
              {project.category}
            </span>

            <span className="text-sm text-textdark/40">
              0{index + 1}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 mt-2">
            <h3 className="text-2xl font-bold text-textdark">
              {project.title}
            </h3>

            <a
              href={project.link}
              className="text-textdark hover:text-accent transition"
              aria-label={`View ${project.title}`}
            >
              ↗
            </a>
          </div>

          <p className="text-textdark/60 mt-2 leading-relaxed">
            {project.description}
          </p>

        </motion.article>
      ))}

    </div>

  </div>
</section>

    // <section id="projects" className="w-full py-24 px-6">
    //   <div className="max-w-7xl mx-auto">

    //     {/* Heading */}
    //     <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
    //       <div>
    //         <span className="text-accent uppercase tracking-widest font-semibold">
    //           My Portfolio
    //         </span>

    //         <h2 className="text-4xl md:text-6xl font-bold text-textdark mt-3">
    //           Latest Projects
    //         </h2>

    //         <p className="text-textdark/60 text-lg mt-4 max-w-xl">
    //           A collection of selected projects showcasing my
    //           creativity and development skills.
    //         </p>
    //       </div>

    //       <span className="text-textdark/50 font-medium">
    //         Selected Works / 2026
    //       </span>
    //     </div>

    //     {/* Project Grid */}
    //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    //       {projects.map((project, index) => (
    //         <article key={project.title} className="group">

    //           {/* Image */}
    //           <a
    //             href={project.link}
    //             className="block overflow-hidden rounded-2xl bg-gray-100"
    //           >
    //             <img
    //               src={project.image}
    //               alt={project.title}
    //               className="w-full aspect-[4/3] object-cover transition duration-500 group-hover:scale-105"
    //             />
    //           </a>

    //           {/* Details */}
    //           <div className="flex items-center justify-between mt-5">
    //             <span className="text-sm text-accent font-semibold">
    //               {project.category}
    //             </span>

    //             <span className="text-sm text-textdark/40">
    //               0{index + 1}
    //             </span>
    //           </div>

    //           <div className="flex items-center justify-between gap-3 mt-2">
    //             <h3 className="text-2xl font-bold text-textdark">
    //               {project.title}
    //             </h3>

    //             <a
    //               href={project.link}
    //               className="text-textdark hover:text-accent transition"
    //               aria-label={`View ${project.title}`}
    //             >
    //               ↗
    //             </a>
    //           </div>

    //           <p className="text-textdark/60 mt-2 leading-relaxed">
    //             {project.description}
    //           </p>

    //         </article>
    //       ))}
    //     </div>

    //   </div>
    // </section>
  );
};

export default Projects;
