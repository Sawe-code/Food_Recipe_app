import { useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { globalContext } from "../contexts/RecipeContexts";

const Details = () => {
  const { id } = useParams();
  const {
    recipeDetailsData,
    setRecipeDetailsData,
    setError,
    setLoading,
    handleFavorites,
    favoritesList,
  } = useContext(globalContext);
  const fetchDataDetails = async () => {
    try {
      const res = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes/${id}`
      );
      const data = await res.json();
      console.log(data);
      if (!res.ok || !data.data.recipe) {
        throw new Error(data.message || "Failed to fetch recipe details!");
      }
      setRecipeDetailsData(data.data.recipe); 
    } catch (error) {
      console.error(error);
      setError(error.message);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchDataDetails();
  }, []);

  if (!recipeDetailsData) {
    return (
      <div className="container mx-auto py-10 text-center text-lg">
        Loading recipe details...
      </div>
    );
  }
  const isFavorite = favoritesList.some(
    (fav) => fav.id === recipeDetailsData.id
  );
  return (
    <div className="container mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="row-start-2 lg:row-start-auto">
        <div className="h-96 overflow-hidden rounded-xl group">
          {recipeDetailsData && (
            <img
              src={recipeDetailsData.image_url}
              alt="item-details"
              className="w-full h-full object-cover block group-hover:scale-105 duration-300"
            />
          )}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <span className="text-sm text-cyan-700 font-medium">
          {recipeDetailsData.publisher}
        </span>
        <h3 className="font-bold text-2xl truncate text-black line-clamp-2">
          {recipeDetailsData.title}
        </h3>
        <div>
          <button
            className={`p-3 mt-auto text-center tracking-wider uppercase inline-block bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition font-semibold ${
              isFavorite
                ? "bg-red-400 text-white hover:bg-red-500"
                : "bg-green-500 text-white hover:bg-green-600"
            }`}
            onClick={() => handleFavorites(recipeDetailsData)}
          >
            {isFavorite ? "Remove Favorite" : "Save as Favorite"}
          </button>
        </div>
        <div>
          <span className="text-2xl font-semibold text-black">Ingredients</span>
          <ul className="flex flex-col gap-3">
            {recipeDetailsData.ingredients.map((ingredient) => (
              <li key={ingredient.id}>
                <span className="text-2xl font-semibold text-black">
                  {ingredient.quantity} {ingredient.unit}
                </span>
                <span className="text-2xl font-semibold text-black">
                  {ingredient.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Details;
