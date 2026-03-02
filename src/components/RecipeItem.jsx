import { Link } from "react-router-dom";
const RecipeItem = ({ item }) => {
  return (
    <div className="w-70  bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-200">
      <div className="h-44 overflow-hidden flex items-center justify-center bg-gray-100">
        <img
          src={item.image_url}
          alt="recipe item"
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>
      <div className="p-5 flex flex-col gap-3">
        <span className="text-sm text-cyan-700 font-medium">
          {item.publisher}
        </span>
        <h3 className="font-bold text-2xl truncate text-black line-clamp-2">
          {item.title}
        </h3>
        <Link
          to={`/recipe-item/${item.id}`}
          className="mt-auto text-center tracking-wider uppercase inline-block bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition font-semibold"
        >
          Recipe Details
        </Link>
      </div>
    </div>
  );
};

export default RecipeItem;
