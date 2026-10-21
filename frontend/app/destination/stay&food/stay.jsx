import { useState, useEffect } from "react";
import axios from "axios";

export default function StayFood({ districtId }) {
  const API = process.env.NEXT_PUBLIC_API_URL;

  const [category, setCategory] = useState("food");
  const [filter, setFilter] = useState("all");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Reset filter when changing main category
  useEffect(() => {
    setFilter("all");
  }, [category]);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        let table = "";

        if (category === "food") {
          table = "popular_food_places";
        } else if (category === "restaurants") {
          table = "restaurants";
        } else if (category === "stays") {
          table = "stays";
        }

        let url = `${API}/api/stayfood/${table}?districtId=${districtId}`;

        // Restaurant filter
        if (category === "restaurants" && filter !== "all") {
          url += `&food_type=${filter}`;
        }

        // Stay price filter
        if (category === "stays" && filter !== "all") {
          url += `&price_range=${filter}`;
        }

        const res = await axios.get(url);

        setData(res.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    if (districtId) {
      fetchData();
    }
  }, [category, districtId, filter, API]);

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* =====================================================
          MAIN CATEGORY TABS
      ====================================================== */}

      <div className="flex flex-wrap gap-4 mb-7 justify-center">

        {/* Popular Foods */}
        <button
          onClick={() => setCategory("food")}
          className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-200 ${
            category === "food"
              ? "bg-orange-500 text-white shadow-md"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Popular Foods
        </button>

        {/* Restaurants */}
        <button
          onClick={() => setCategory("restaurants")}
          className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-200 ${
            category === "restaurants"
              ? "bg-orange-500 text-white shadow-md"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Restaurants
        </button>

        {/* Stays */}
        <button
          onClick={() => setCategory("stays")}
          className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-200 ${
            category === "stays"
              ? "bg-orange-500 text-white shadow-md"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Stays
        </button>

      </div>


      {/* =====================================================
          RESTAURANT FILTERS
      ====================================================== */}

      {category === "restaurants" && (
        <div className="flex flex-wrap gap-3 mb-8 justify-center">

          {/* All */}
          <button
            onClick={() => setFilter("all")}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
              filter === "all"
                ? "bg-orange-500 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            All
          </button>

          {/* Veg */}
          <button
            onClick={() => setFilter("veg")}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
              filter === "veg"
                ? "bg-green-500 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            🥗 Veg
          </button>

          {/* Veg & Non-Veg */}
          <button
            onClick={() => setFilter("both")}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
              filter === "both"
                ? "bg-orange-500 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            🥗🍗 Veg & Non-Veg
          </button>

        </div>
      )}


      {/* =====================================================
          STAY FILTERS
      ====================================================== */}

      {category === "stays" && (
        <div className="flex flex-wrap gap-3 mb-8 justify-center">

          {/* All */}
          <button
            onClick={() => setFilter("all")}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
              filter === "all"
                ? "bg-orange-500 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            All
          </button>

          {/* Budget */}
          <button
            onClick={() => setFilter("budget")}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
              filter === "budget"
                ? "bg-green-500 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            💰 Budget
          </button>

          {/* Medium */}
          <button
            onClick={() => setFilter("medium")}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
              filter === "medium"
                ? "bg-blue-500 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            🏨 Medium
          </button>

          {/* Premium */}
          <button
            onClick={() => setFilter("premium")}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
              filter === "premium"
                ? "bg-orange-500 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            ⭐ Premium
          </button>

        </div>
      )}


      {/* =====================================================
          LOADING
      ====================================================== */}

      {loading && (
        <div className="flex justify-center items-center py-16">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-orange-500 rounded-full animate-spin"></div>
        </div>
      )}


      {/* =====================================================
          CARDS
      ====================================================== */}

      {!loading && data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {data.map((item) => (

            <div
              key={
                item.food_place_id ||
                item.restaurant_id ||
                item.stay_id
              }
              className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >

              {/* ================= IMAGE ================= */}

              <div className="relative h-56 overflow-hidden">

                <img
                  src={item.image_url}
                  alt={item.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Image Gradient */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent"></div>


                {/* Rating */}

                <div className="absolute top-3 right-3 bg-white px-3 py-1.5 rounded-full shadow-md">

                  <span className="text-yellow-500 text-sm">
                    ★
                  </span>

                  <span className="ml-1 text-sm font-semibold text-gray-800">
                    {item.rating}
                  </span>

                </div>


                {/* Restaurant Food Type */}

                {category === "restaurants" && (
                  <div className="absolute bottom-3 left-3">

                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-md ${
                        item.food_type === "veg"
                          ? "bg-green-500 text-white"
                          : "bg-orange-500 text-white"
                      }`}
                    >
                      {item.food_type === "veg"
                        ? "🥗 Veg"
                        : "🥗🍗 Veg & Non-Veg"}
                    </span>

                  </div>
                )}


                {/* Stay Price Category */}

                {category === "stays" && (
                  <div className="absolute bottom-3 left-3">

                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-md ${
                        item.price_range === "budget"
                          ? "bg-green-500 text-white"
                          : item.price_range === "medium"
                          ? "bg-blue-500 text-white"
                          : "bg-orange-500 text-white"
                      }`}
                    >
                      {item.price_range === "budget" &&
                        "💰 Budget"}

                      {item.price_range === "medium" &&
                        "🏨 Medium"}

                      {item.price_range === "premium" &&
                        "⭐ Premium"}
                    </span>

                  </div>
                )}

              </div>


              {/* ================= CONTENT ================= */}

              <div className="p-5">

                {/* Name */}

                <h3 className="text-xl font-bold text-gray-900 truncate">
                  {item.name}
                </h3>


                {/* Address */}

                <p className="text-gray-500 text-sm mt-1 line-clamp-1">
                  📍 {item.address}
                </p>


                {/* =================================================
                    RESTAURANT DETAILS
                ================================================== */}

                {category === "restaurants" && (
                  <div className="mt-4 pt-4 border-t border-gray-100">

                    <div className="flex items-center justify-between gap-3">

                      {/* Cuisine */}

                      <div>
                        <p className="text-xs text-gray-400 uppercase">
                          Cuisine
                        </p>

                        <p className="text-sm font-medium text-gray-700 mt-1">
                          {item.cuisine_type}
                        </p>
                      </div>


                      {/* Price Range */}

                      <div className="text-right">

                        <p className="text-xs text-gray-400 uppercase">
                          Price
                        </p>

                        <p className="text-sm font-semibold text-gray-800 mt-1">
                          {item.price_range === "Budget" && "💰 Budget"}

                          {item.price_range === "Medium" && "🏨 Medium"}

                          {item.price_range === "Expensive" &&
                            "⭐ Expensive"}
                        </p>

                      </div>

                    </div>

                  </div>
                )}


                {/* =================================================
                    STAY DETAILS
                ================================================== */}

                {category === "stays" && (
                  <div className="mt-4 pt-4 border-t border-gray-100">

                    <div className="flex items-center justify-between">

                      {/* Accommodation Type */}

                      <div>

                        <p className="text-xs text-gray-400 uppercase">
                          Type
                        </p>

                        <p className="text-sm font-medium text-gray-700 mt-1">
                          🏨 {item.stay_type}
                        </p>

                      </div>


                      {/* Amount Range */}

                      <div className="text-right">

                        <p className="text-xs text-gray-400 uppercase">
                          Price Range
                        </p>

                        <p className="text-sm font-semibold text-gray-800 mt-1">
                          {item.amount_range}
                        </p>

                      </div>

                    </div>

                  </div>
                )}

              </div>

            </div>

          ))}

        </div>
      )}


      {/* =====================================================
          NO DATA
      ====================================================== */}

      {!loading && data.length === 0 && (
        <div className="text-center py-16">

          <div className="text-5xl mb-4">
            🔍
          </div>

          <p className="text-gray-500 text-lg">
            No results found.
          </p>

          <p className="text-gray-400 text-sm mt-1">
            Try selecting another category.
          </p>

        </div>
      )}

    </div>
  );
}