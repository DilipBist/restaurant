const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export async function getDishes(search = "chicken") {
    try {
        const res = await fetch(`${BASE_URL}/search.php?s=${search}`);
        const data = await res.json();
        return data.meals;
    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
}


