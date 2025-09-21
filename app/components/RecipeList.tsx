"use client";
import React from "react";
import Link from "next/link";
const recipes = [
  {
    _id: "1",
    title: "Pasta Carbonara",
    description:
      "A classic Italian pasta dish with eggs, cheese, pancetta and black pepper. Ready in 25 minutes and serves 4.",
  },
  {
    _id: "2",
    title: "Quick Chicken Stir Fry",
    description:
      "A healthy and quick meal with chicken breast, colorful vegetables, and a simple soy-honey sauce. Ready in 25 minutes and serves 4.",
  },
  {
    _id: "3",
    title: "Classic Greek Salad",
    description:
      "A refreshing Mediterranean salad with cucumbers, tomatoes, onions, bell peppers, feta cheese, and kalamata olives, dressed in olive oil and red wine vinegar. Ready in 15 minutes and serves 4.",
  },
];
function RecipeList({ query }: { query: string }) {
  await 
  const results = query
    ? recipes.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(query.toLowerCase()) ||
          recipe.description.toLowerCase().includes(query.toLowerCase())
      )
    : recipes;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {results.map((recipe) => (
        <Link
          key={recipe._id}
          href={`/recipes/${recipe._id}`}
          className="bg-white border rounded-xl overflow-hidden transition-all duration-300 transform flex flex-col"
        >
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800">{recipe.title}</h2>
          </div>

          <div className="p-5 flex-grow">
            <p className="text-gray-600 mb-4 line-clamb-5">
              {recipe.description}
            </p>
          </div>

          {/* <div className="px-5 pb-5 pt-2 border-top border-gray-100">
            <div className="text-blue-600 font-medium flex items-center justify-end">
              View Recipe
              <svg>

              </svg>
            </div>
          </div> */}
        </Link>
      ))}
    </div>
  );
}

export default RecipeList;
