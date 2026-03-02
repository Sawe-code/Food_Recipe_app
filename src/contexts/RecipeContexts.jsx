import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const globalContext = createContext();
export default function GlobalState({ children }) {
  const [searchParam, setSearchParam] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetailsData, setRecipeDetailsData] = useState(null);
  const [favoritesList, setFavoritesList] = useState([]);


  const navigate = useNavigate();


  const fetchRecipes = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchParam}`
      );
      const data = await res.json();
      //console.log(data);
      if (!res.ok || !data.data.recipes) {
        throw new Error(data.message || "Fail to Fetch recipes!");
      }
      setRecipeList(data.data.recipes);
      navigate("/");
    } catch (error) {
      console.error(error);
      setError(error.message);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    fetchRecipes();
    setSearchParam("");
    //
  };

  const handleFavorites = (item) => {
    setFavoritesList((prev) => {
      const exists = prev.some((fav) => fav.id === item.id); //some returns true or false
      if (exists) {
        return prev.filter((fav) => fav.id !== item.id); // remove from favorites
      } else {
        return [...prev, item]; //add to favorites
      }
    });
  };

  useEffect(() => {
    localStorage.getItem("favorites") && setFavoritesList(JSON.parse(localStorage.getItem("favorites")));
  }, []);
  useEffect(() => {
    if (favoritesList.length > 0) {
      localStorage.setItem("favorites", JSON.stringify(favoritesList));
    }
  }, [favoritesList]);

  return (
    <globalContext.Provider
      value={{
        searchParam,
        setSearchParam,
        handleSearch,
        loading,
        error,
        recipeList,
        recipeDetailsData,
        setRecipeDetailsData,
        setError,
        setLoading,
        handleFavorites,
        favoritesList,
      }}
    >
      {children}
    </globalContext.Provider>
  );
}
