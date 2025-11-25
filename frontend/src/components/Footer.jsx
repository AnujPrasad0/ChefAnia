import chefHatcolor from "../assets/chefHatcolor.webp";
import { motion } from "motion/react";
import { Facebook, Github, Instagram, Linkedin, Menu, X } from "lucide-react";

const Footer = () => {
  const icons = [
    { icon: <Facebook />, link: "https://www.facebook.com/anujprasad65" },
    { icon: <Instagram />, link: "https://www.instagram.com/anujprasad0" },
    { icon: <X />, link: "https://x.com/anujprasad0" },
    { icon: <Github />, link: "https://github.com/AnujPrasad0" },
    {
      icon: <Linkedin />,
      link: "https://www.linkedin.com/in/anujprasad0",
    },
  ];

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2, // delay between each child
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: 100 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="flex flex-col items-center w-full bg-[#f7ecf0] text-[#293a4a] gap-5 py-8 px-5 border-t-3 border-[#293a4a] sm:flex-row justify-between sm:px-10 sm:py-10 md:px-20">
      <div className="flex flex-col items-center gap-3">
        <motion.div
          initial={{
            x: -100,
            opacity: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.5 }}
          className="flex items-center gap-2"
        >
          <div className="pb-1.5 w-10 lg:w-14">
            <img src={chefHatcolor} alt="Logo" />
          </div>
          <div className="font-semibold dm-serif text-3xl lg:text-4xl">
            ChefAnia
          </div>
        </motion.div>
        <motion.p
          initial={{
            x: -100,
            opacity: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.5 }}
          className="roboto text-sm lg:text-xl"
        >
          Developed by{" "}
          <a
            className="italic font-bold text-[#b14c6c] dm-serif"
            href="https://my-portfolio-64sh.onrender.com/"
            target="_blank"
          >
            Anuj Prasad
          </a>
          .
        </motion.p>
      </div>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.5 }}
        className="flex items-center justify-around gap-4 md:gap-7"
      >
        {icons.map((icon, index) => (
          <motion.a
            key={index}
            variants={item}
            href={icon.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {icon.icon}
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
};

export default Footer;
