import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getDishes } from "../api/mealApi";
import DishCard from "../components/ui/DishCard";
import { opacity, staggerParent } from "../animations/motionVariants";

const TopDishes = () => {
  const [dishesData, setDishesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDishes() {
      const meals = await getDishes("chicken");

      if (!meals) return;

      const formatted = meals.slice(0, 8).map((meal) => ({
        id: meal.idMeal,
        image: meal.strMealThumb,
        title: meal.strMeal,
        description: meal.strInstructions.slice(0, 90) + "...",
        price: (Math.random() * 10 + 10).toFixed(2),
      }));

      setDishesData(formatted);
      setLoading(false);
    }

    fetchDishes();
  }, []);

  if (loading) return <p>Loading dishes...</p>;

  return (
    <div className="row g-0">
      {/* LEFT COLUMN */}
      <div className="col-lg-6">
        <motion.div
          className="top_dishes_content_container border_right"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="dish_content__container padding_dishContiaer">
            {dishesData.slice(0, 4).map((dish) => (
              <motion.div key={dish.id} variants={opacity}>
                <DishCard dish={dish} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="col-lg-6">
        <motion.div
          className="top_dishes_content_container"
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="dish_content__container padding_dishContiaer">
            {dishesData.slice(4, 8).map((dish) => (
              <motion.div key={dish.id} variants={opacity}>
                <DishCard dish={dish} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TopDishes;
