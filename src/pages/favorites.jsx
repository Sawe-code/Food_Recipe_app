import { globalContext } from "../contexts/RecipeContexts";
import { useContext } from "react";
import RecipeItem from "../components/RecipeItem";

const Favorites = () => {
  const { favoritesList } = useContext(globalContext);
  if (!favoritesList || favoritesList.length === 0) {
    return (
      <div className="container mx-auto py-10 text-center text-xl font-semibold">
        No favorites yet ❤️
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 flex flex-wrap justify-center gap-10">
      {favoritesList.map((item) => (
        <RecipeItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default Favorites;
