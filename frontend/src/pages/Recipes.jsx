import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { fetchRecipe } from "../slices/recipeSlice";
import { NavLink, Outlet } from "react-router-dom";
import { motion } from "motion/react";

const Recipes = () => {
  const dispatch = useDispatch();
  const MotionNavLink = motion.create(NavLink);

  const arr = ["generate", "saved", "favourite", "explore"];

  return (
    <div className="bg-[#f7ecf0] w-full p-5 flex flex-col items-center md:items-start gap-10 md:flex-row pb-15">
      <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full sm:gap-x-20 sm:gap-y-6 md:pt-10 md:flex md:flex-col md:gap-[3.5rem] md:w-[33%] xl:w-100">
        {arr.map((item, index) => (
          <MotionNavLink
            key={index}
            initial={{
              opacity: 0,
              x: index % 2 == 0 ? "var(--distance1)" : "var(--distance2)",
            }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 * index }}
            to={item}
            onClick={() => {
              dispatch(fetchRecipe());
            }}
            className={({ isActive }) =>
              `bg-[#293a4a] text-center roboto text-xl py-2 px-2 rounded-2xl cursor-pointer capitalize sm:py-3 md:text-2xl lg:text-3xl [--distance1:-100px] md:[--distance1:-100px] [--distance2:100px] md:[--distance2:-100px] ${
                isActive
                  ? "bg-linear-to-r from-[#b14c6c] to-[#66435b]"
                  : "bg-[#293a4a]"
              }`
            }
          >
            {item}
          </MotionNavLink>
        ))}
      </div>
      <div className="bg-[#293a4a] h-1 w-full md:w-1 md:self-stretch md:h-auto md:top-25 md:max-w-[1%] rounded-full"></div>
      <div className="md:w-[66%] xl:w-auto xl:flex-1">
        <Outlet />
      </div>
    </div>
  );
};

export default Recipes;
