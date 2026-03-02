import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { globalContext } from "../contexts/RecipeContexts";

const Navbar = () => {
  const { searchParam, setSearchParam, handleSearch } = useContext(globalContext);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center py-5 px-4 gap-6">
        
        <h2 className="text-2xl font-extrabold tracking-wide">
          <NavLink
            to={"/"}
            className="text-green-600 hover:text-green-700 duration-300"
          >
            Food Recipe
          </NavLink>
        </h2>

        <form onSubmit={handleSearch} className="w-full lg:w-auto">
          <input
            type="text"
            placeholder="Enter Items..."
            name="Search"
            value={searchParam}
            onChange={(event) => setSearchParam(event.target.value)}
            className="w-full lg:w-96 bg-gray-100 p-3 px-6 rounded-full outline-none shadow-sm focus:ring-2 focus:ring-green-400 transition"
          />
        </form>

        <ul className="flex gap-8 text-lg font-medium">
          <li>
            <NavLink
              to={"/"}
              className="text-gray-700 hover:text-green-600 duration-300"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/favorites"}
              className="text-gray-700 hover:text-green-600 duration-300"
            >
              Favorites
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
