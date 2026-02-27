import { useEffect, useState } from "react";
import { getDishes } from "../api/mealApi";

export default function useMeals() {
    const [dishesData, setDishesData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchDishes() {
            const meals = await getDishes("chicken");

            if (!meals) return;

            const formatted = meals.map((meal) => ({
                id: meal.idMeal,
                image: meal.strMealThumb,
                title: meal.strMeal,
                description: meal.strInstructions.slice(0, 120) + "...",
                price: (Math.random() * 10 + 10).toFixed(2),
            }));

            setDishesData(formatted);
            setLoading(false);
        }

        fetchDishes();
    }, []);

    return { dishesData, loading }
}