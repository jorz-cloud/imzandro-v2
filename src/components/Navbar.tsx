

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { heroDetails } from "../data/portfolio";
import Divider from "./Divider";
import Zlogo from "../assets/Zlogo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = heroDetails[0].navitem;

  const handleNavClick = (item: string) => {
    const sectionId = item.toLowerCase();
    const target = document.getElementById(sectionId);

    if (!target) return;

    // Close the mobile menu
    setIsOpen(false);

    // Scroll after the menu starts closing
    requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between bg-white/60 backdrop-blur-lg relative">

        {/* Logo */}
        {/* <a
          href="#home"
          onClick={() => handleNavClick("Home")}
          className="text-3xl font-bold tracking-tight font-sans"
        >
          <span className="text-textdark">Z</span>
          <span className="text-accent">O</span>
          <span className="text-textdark">.</span>
        </a> */}

            <a
            href="#home"
            onClick={() => handleNavClick("Home")}
            className="flex items-center"
            >
            <img
                src={Zlogo}
                alt="Zandro Logo"
                className="w-12 h-12 object-contain"
            />
            </a>



        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-9">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={`#${item.toLowerCase()}`}
              className="text-textdark hover:text-accent2 transition-colors font-semibold duration-500 hover:scale-105"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Desktop Contact Button */}
        <a
          href="#contact"
          className="hidden md:flex p-2 text-xl text-textlight bg-textdark rounded-full px-8 hover:bg-accent hover:text-textdark transition-colors"
        >
          Let's Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-textdark text-2xl"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          <motion.span
            key={isOpen ? "close" : "menu"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="block"
          >
            {isOpen ? "✕" : "☰"}
          </motion.span>
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
            {isOpen && (
            <div className="md:hidden bg-white shadow-lg">
                <div className="flex flex-col px-6 py-5 gap-5">
                {navItems.map((item, index) => (
                    <button
                    key={index}
                    type="button"
                    onClick={() => {
                        const target = document.getElementById(
                        item.toLowerCase()
                        );

                        setIsOpen(false);

                        if (target) {
                        window.location.hash = item.toLowerCase();
                        }
                    }}
                    className="text-left text-textdark font-semibold py-2"
                    >
                    {item}
                    </button>
                ))}

                <button
                    type="button"
                    onClick={() => {
                    setIsOpen(false);
                    window.location.hash = "contact";
                    }}
                    className="text-center mt-2 py-3 rounded-full bg-textdark text-white font-semibold"
                >
                    Let's Talk
                </button>
                </div>
            </div>
            )}

      <Divider />
    </header>
  );
};

export default Navbar;


// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// import { heroDetails } from "../data/portfolio";
// import Divider from "./Divider";







// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navItems = heroDetails[0].navitem;

// const handleNavClick = (item: string) => {
//   setIsOpen(false);

//   const sectionId = item.toLowerCase();

//   document.getElementById(sectionId)?.scrollIntoView({
//     behavior: "smooth",
//     block: "start",
//   });
// };


//   return (
//     <header className="fixed top-0 left-0 z-50 w-full">

//       <nav className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between bg-white/60 backdrop-blur-lg relative">

//         {/* Logo */}
//         <a
//           href="#home"
//           onClick={() => setIsOpen(false)}
//           className="text-3xl font-bold tracking-tight font-sans"
//         >
//           <span className="text-textdark">Z</span>
//           <span className="text-accent">O</span>
//           <span className="text-textdark">.</span>
//         </a>

//         {/* Desktop Navigation */}
//         <div className="hidden md:flex items-center gap-9">

//           {navItems.map((item, index) => (
//             <a
//               key={index}
//               href={`#${item.toLowerCase()}`}
//               className="text-textdark hover:text-accent2 transition-colors font-semibold duration-500 hover:scale-105"
//             >
//               {item}
//             </a>
//           ))}

//         </div>

//         {/* Desktop Contact Button */}
//         <a
//           href="#contact"
//           className="hidden md:flex p-2 text-xl text-textlight bg-textdark rounded-full px-8 hover:bg-accent hover:text-textdark transition-colors"
//         >
//           Let's Talk
//         </a>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="md:hidden p-2 text-textdark text-2xl"
//           aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
//           aria-expanded={isOpen}
//         >
//           <motion.span
//             key={isOpen ? "close" : "menu"}
//             initial={{ rotate: -90, opacity: 0 }}
//             animate={{ rotate: 0, opacity: 1 }}
//             transition={{ duration: 0.2 }}
//             className="block"
//           >
//             {isOpen ? "✕" : "☰"}
//           </motion.span>
//         </button>

//       </nav>

//       {/* Mobile Dropdown Menu */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3, ease: "easeInOut" }}
//             className="md:hidden overflow-hidden bg-white/95 backdrop-blur-lg shadow-lg"
//           >

//             <div className="flex flex-col px-6 py-5 gap-5">

//                {navItems.map((item, index) => (
//                     <motion.a
//                         key={index}
//                         href={`#${item.toLowerCase()}`}
//                         onClick={(e) => {
//                         e.preventDefault();

//                         const target = document.getElementById(item.toLowerCase());

//                         target?.scrollIntoView({
//                             behavior: "smooth",
//                             block: "start",
//                         });

//                         setTimeout(() => {
//                             setIsOpen(false);
//                         }, 300);
//                         }}
//                         initial={{ opacity: 0, x: -20 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{
//                         duration: 0.3,
//                         delay: index * 0.05,
//                         }}
//                         className="text-textdark font-semibold hover:text-accent2 transition-colors"
//                     >
//                         {item}
//                     </motion.a>
//                     ))}

//               {/* Mobile Contact Button */}
//                 <a
//                 href="#contact"
//                 onClick={() => handleNavClick("Contact")}
//                 className="text-center mt-2 py-3 rounded-full bg-textdark text-white font-semibold hover:bg-accent hover:text-textdark transition-colors"
//                 >
//                 Let's Talk
//                 </a>

//             </div>

//           </motion.div>
//         )}
//       </AnimatePresence>

//       <Divider />

//     </header>
//   );
// };

// export default Navbar;







// import { heroDetails } from "../data/portfolio";

// import Divider from "./Divider";

// const Navbar = () =>{

//     return(
//     <header className=" fixed top-0 left-0 z-50 w-full
//         ">

//         <nav className="max-w-7xl mx-auto  h-20 flex items-center justify-between bg-white/60 backdrop-blur-lg">

//                  <a href="#home" className="text-3xl font-bold tracking-tight font-sans">
//                     <span className="text-textdark">Z</span>
//                     <span className="text-accent">O</span>
//                     <span className="text-textdark">.</span>
//                 </a>

//                  <div className="hidden md:flex items-center gap-9">

//                         {heroDetails[0].navitem.map((item, index) =>(
//                             <a
//                              key={index}
//                              href={`#${item.toLowerCase()}`}
//                              className=" text-textdark hover:text-accent2 transition-colors font-semibold duration-500 hover:scale-105"
//                             >
//                                 {item}
//                             </a>
//                         ))
//                         }
//                  </div>

//                 <button className=" hidden md:flex p-2 text-xl text-textlight bg-textdark rounded-full px-8 hover:bg-accent hover:text-textdark transition-colors">
//                     Let's Talk
//                 </button>
            
//         </nav>

//               <Divider />
//       </header>
//     );

// };

// export default Navbar;