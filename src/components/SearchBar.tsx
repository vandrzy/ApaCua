import type React from "react";
import { useState } from "react";
import { useSearchCity } from "../hooks/useSearchCity";

const SearchBar = () => {
  const [search, setSearch] = useState<string>("");
  const { setSearchCity } = useSearchCity();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const city = search.trim();
    if (!city) return;

    setSearchCity(city);
    setSearch("");
  };

  return (
    <form
      action=""
      onSubmit={handleSubmit}
      className="p-4 flex items-center justify-center w-full fixed z-10 top-0"
    >
      {/* <h1>{search}</h1> */}
      <input
        onChange={(e) => setSearch(e.target.value)}
        value={search}
        type="text"
        placeholder="Ketikkan nama kota......."
        className="p-2 text-sm text-slate-500 border-solid border-2 rounded-sm border-[#FFE7C2] focus:ring-[#FF930A] focus:border-[#FF930A] focus:outline-none"
      />
    </form>
  );
};

export default SearchBar;
