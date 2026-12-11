
import { techStack } from "../data/techStack";
import { motion } from "framer-motion";

const skills = [
  {
    title: "UI/UX Design",
    description:
      "Creating intuitive and user-friendly digital experiences.",
  },
  {
    title: "Web Design",
    description:
      "Designing modern, responsive, and visually engaging websites.",
  },
  {
    title: "Frontend Development",
    description:
      "Building responsive interfaces using modern web technologies.",
  },
];

const Skills = () => {
  return (

<section  className="w-full py-24 px-6">
  <div className="max-w-7xl mx-auto">

    {/* Section Heading - Pop Up */}
    <motion.div
      className="max-w-2xl mb-14"
      initial={{ opacity: 0, scale: 0.8, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      <span className="text-accent2 uppercase tracking-widest font-semibold">
        What I Do
      </span>

      <h2 className="text-4xl md:text-6xl font-bold text-textdark mt-3">
        Skills & Expertise
      </h2>

      <p className="text-textdark/60 text-lg mt-5">
        I combine creativity and technology to create
        meaningful digital experiences.
      </p>
    </motion.div>

    {/* Skills - Staggered Pop Up */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {skills.map((skill, index) => (
        <motion.div
          key={skill.title}
          className="p-8 border border-gray-200 rounded-2xl hover:bg-accent/10 transition"
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
            delay: index * 0.15,
          }}
        >
          <span className="text-accent2 text-sm font-semibold">
            0{index + 1}
          </span>

          <h3 className="text-2xl font-bold text-textdark mt-8">
            {skill.title}
          </h3>

          <p className="text-textdark/60 mt-3 leading-relaxed">
            {skill.description}
          </p>
        </motion.div>
      ))}
    </div>

    {/* Tools Section - Slide Up */}
    <motion.div
      className="mt-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      <h3 className="text-2xl md:text-3xl font-bold text-textdark mb-8">
        Tools & Technologies
      </h3>

      {/* Technology Icons - Staggered Pop Up */}
      <div className="flex flex-wrap items-center gap-8 md:gap-12">
        {techStack.map((tech, index) => {
          const Icon = tech.icon;

          return (
            <motion.div
              key={tech.name}
              className="flex flex-col items-center gap-3 group"
              initial={{ opacity: 0, y: 40, scale: 0.7 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.1,
              }}
            >
              <Icon
                className="text-4xl md:text-5xl transition duration-300 group-hover:scale-125"
                style={{ color: tech.color }}
              />

              <span className="text-sm text-textdark/60">
                {tech.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>

  </div>
</section>


    // <section id="skills" className="w-full py-24 px-6">
    //   <div className="max-w-7xl mx-auto">

    //     <div className="max-w-2xl mb-14">
    //       <span className="text-accent uppercase tracking-widest font-semibold">
    //         What I Do
    //       </span>

    //       <h2 className="text-4xl md:text-6xl font-bold text-textdark mt-3">
    //         Skills & Expertise
    //       </h2>

    //       <p className="text-textdark/60 text-lg mt-5">
    //         I combine creativity and technology to create
    //         meaningful digital experiences.
    //       </p>
    //     </div>

    //     {/* Skills */}
    //     <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
    //       {skills.map((skill, index) => (
    //         <div
    //           key={skill.title}
    //           className="p-8 border border-gray-200 rounded-2xl hover:bg-accent/10 transition"
    //         >
    //           <span className="text-accent text-sm font-semibold">
    //             0{index + 1}
    //           </span>

    //           <h3 className="text-2xl font-bold text-textdark mt-8">
    //             {skill.title}
    //           </h3>

    //           <p className="text-textdark/60 mt-3 leading-relaxed">
    //             {skill.description}
    //           </p>
    //         </div>
    //       ))}
    //     </div>

    //     {/* Tools */}
    //     <div className="mt-20">
    //       <h3 className="text-2xl md:text-3xl font-bold text-textdark mb-8">
    //         Tools & Technologies
    //       </h3>

    //       <div className="flex flex-wrap items-center gap-8 md:gap-12">
    //         {techStack.map((tech) => {
    //           const Icon = tech.icon;

    //           return (
    //             <div
    //               key={tech.name}
    //               className="flex flex-col items-center gap-3 group"
    //             >
    //               <Icon
    //                 className="text-4xl md:text-5xl transition duration-300 group-hover:scale-125"
    //                 style={{ color: tech.color }}
    //               />

    //               <span className="text-sm text-textdark/60">
    //                 {tech.name}
    //               </span>
    //             </div>
    //           );
    //         })}
    //       </div>
    //     </div>

    //   </div>
    // </section>
  );
};

export default Skills;
