import React from "react";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";

type HomeProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
async function Home({ searchParams }: HomeProps) {
  const query = (await searchParams).q as string;
  return (
    <main className="min-h-screen py-12 px-16 max-w-6xl mx-auto bg-white">
      <h1 className="text-4xl text-center font-bold mb-3 text-gray-800">
        Recipe Suggester
      </h1>
      <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-center">
        Find delicious recipes based on ingredients you have or dishes
        you&apos;re craving
      </p>

      <SearchBar />
      <RecipeList query={query} />
    </main>
  );
}

export default Home;
