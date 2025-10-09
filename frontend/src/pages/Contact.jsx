import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { motion } from "motion/react";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  function submitHandler(data) {
    toast.info("This is dummy contact page");
    reset();
  }

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: 100 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  const item2 = {
    hidden: { opacity: 0, x: -100 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="flex flex-col bg-[#f7ecf0] px-5 py-10 gap-10 items-center md:flex-row md:items-start md:justify-around pb-20">
      <motion.div
        onSubmit={handleSubmit(submitHandler)}
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center gap-5 max-w-100 md:max-w-120 lg:gap-10 md:pt-20 lg:pt-10"
      >
        <motion.h1
          variants={item2}
          className="text-[#293a4a] text-5xl dm-serif text-center md:text-6xl lg:text-8xl"
        >
          Contact Us
        </motion.h1>
        <motion.p
          variants={item2}
          className="text-[#293a4a] text-lg roboto text-center md:text-2xl lg:text-4xl lg:leading-14"
        >
          Feel free to contact us any time. We will get back to you as soon as
          possible.
        </motion.p>
      </motion.div>
      <div className="relative w-full max-w-100 md:max-w-150">
        <motion.form
          onSubmit={handleSubmit(submitHandler)}
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 w-full bg-white rounded-2xl p-5 flex flex-col items-center gap-5"
        >
          <motion.input
            variants={item}
            className="bg-linear-to-r from-[#b14c6c] to-[#66435b] rounded-2xl w-full text-2xl py-2 px-4 outline-white md:py-4"
            {...register("name", { required: "Name is required" })}
            type="text"
            placeholder="Name"
          />
          <motion.input
            variants={item}
            className="bg-linear-to-r from-[#b14c6c] to-[#66435b] rounded-2xl w-full text-2xl py-2 px-4 outline-white md:py-4"
            {...register("email", { required: "Email is required" })}
            type="email"
            placeholder="Email"
          />
          <motion.textarea
            variants={item}
            className="bg-linear-to-r from-[#b14c6c] to-[#66435b] rounded-2xl w-full text-2xl py-2 px-4 outline-white md:py-4 min-h-30"
            {...register("message", { required: "Message is required" })}
            placeholder="Write your message here"
          ></motion.textarea>
          <motion.button
            variants={item}
            className="bg-linear-to-r from-[#b14c6c] to-[#66435b] rounded-2xl w-full max-w-40 text-2xl py-2 px-4 cursor-pointer"
          >
            Send
          </motion.button>
        </motion.form>

        <div className="absolute top-1 left-1 w-full h-full bg-linear-to-r from-[#b14c6c] to-[#66435b] rounded-2xl"></div>
      </div>
    </div>
  );
};

export default Contact;
