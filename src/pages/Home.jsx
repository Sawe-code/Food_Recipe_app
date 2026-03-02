import { useContext } from "react";
import { globalContext } from "../contexts/RecipeContexts";
import RecipeItem from "../components/RecipeItem";

const Home = () => {
  const { error, loading, recipeList } = useContext(globalContext);
  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-4 flex flex-col items-center">
        {loading && (
          <p className="text-lg font-medium text-gray-600 animate-pulse">
            Loading....
          </p>
        )}

        {error && <p className="text-red-500 font-semibold mt-4">{error}</p>}

        <div className="mt-10 flex  flex-wrap justify-center gap-10">
          {recipeList && recipeList.length > 0
            ? recipeList.map((item) => <RecipeItem item={item} key={item.id} />)
            : !loading && (
                <div className="lg:text-4xl text-xl text-center font-extrabold text-gray-700">
                  Nothing to Show. Please search something!
                </div>
              )}
        </div>
      </div>
    </div>
  );
};

export default Home;
