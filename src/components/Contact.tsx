import { motion } from "framer-motion";

const Contact = () => {
  return (

<section className="w-full px-6 py-24">
  <div className="max-w-7xl mx-auto">

    {/* Contact Card */}
    <motion.div
      className="bg-[#DFFBFA] rounded-3xl px-8 py-16 md:px-16 md:py-24 text-center relative overflow-hidden"
      initial={{ opacity: 0, y: 70, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.9,
        ease: "easeOut",
      }}
    >

      {/* Decorative Background Circle */}
      <motion.div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/40 blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Availability Indicator */}
      <motion.div
        className="relative flex items-center justify-center gap-2 mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.span
          className="w-2.5 h-2.5 rounded-full bg-accent2"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        />

        <span className="text-sm font-medium text-textdark/70">
          Available for Projects
        </span>
      </motion.div>

      {/* Small Heading */}
      <motion.span
        className="relative uppercase tracking-widest text-sm font-semibold text-textdark/60"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        Have a Project in Mind?
      </motion.span>

      {/* Main Heading */}
      <motion.h2
        className="relative text-4xl md:text-7xl font-bold text-textdark mt-5 leading-tight max-w-4xl mx-auto"
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{
          duration: 0.8,
          delay: 0.4,
          ease: "easeOut",
        }}
      >
        Let's Create Something
        <span className="text-accent2"> Amazing.</span>
      </motion.h2>

      {/* Description */}
      <motion.p
        className="relative text-textdark/60 text-lg md:text-xl max-w-2xl mx-auto mt-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        Have an idea or project you'd like to bring to life?
        Let's talk about how we can make it happen.
      </motion.p>

      {/* Contact Button */}
      <motion.a
        href="mailto:zandroobalesortega@gmail.com"
        className="relative inline-flex items-center gap-3 mt-10 px-9 py-4 rounded-full bg-textdark text-white font-semibold hover:bg-accent hover:text-textdark transition duration-300"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.7, delay: 0.7 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
      >
        Get in Touch

        <motion.span
          className="text-xl"
          whileHover={{ x: 5, y: -5 }}
          transition={{ duration: 0.2 }}
        >
          ↗
        </motion.span>
      </motion.a>

    </motion.div>

    {/* Mini Footer */}
    <motion.div
      className="flex flex-col md:flex-row justify-between items-center gap-4 mt-10 text-sm text-textdark/50"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.7, delay: 0.2 }}
    >
      <p>
        © 2026 Zandro. All Rights Reserved.
      </p>

      <p>
        Designed & Developed with passion.
      </p>

      <a
        href="#home"
        className="font-semibold text-textdark hover:text-accent transition"
      >
        Back to Top ↑
      </a>
    </motion.div>

  </div>
</section>






    // <section id="contact" className="w-full px-6 py-24">
    //   <div className="max-w-7xl mx-auto">

    //     <div className="bg-[#DFFBFA] rounded-3xl px-8 py-16 md:px-16 md:py-24 text-center">

    //       <span className="uppercase tracking-widest text-sm font-semibold text-textdark/60">
    //         Have a Project in Mind?
    //       </span>

    //       <h2 className="text-4xl md:text-7xl font-bold text-textdark mt-5 leading-tight max-w-4xl mx-auto">
    //         Let's Create Something
    //         <span className="text-accent"> Amazing.</span>
    //       </h2>

    //       <p className="text-textdark/60 text-lg md:text-xl max-w-2xl mx-auto mt-6">
    //         Have an idea or project you'd like to bring to life?
    //         Let's talk about how we can make it happen.
    //       </p>

    //       <a
    //         href="mailto:your-email@example.com"
    //         className="inline-flex items-center gap-3 mt-10 px-9 py-4 rounded-full bg-textdark text-white font-semibold hover:bg-accent hover:text-textdark transition duration-300"
    //       >
    //         Get in Touch
    //         <span className="text-xl">↗</span>
    //       </a>

    //     </div>
    //   </div>
    // </section>
  );
};

export default Contact;
