import { createContext, useState, type ReactNode } from "react";

type SearchCityContextType = {
  searchCity: string | null;
  setSearchCity: React.Dispatch<React.SetStateAction<string | null>>;
};

export const SearchCityCotenxt = createContext<SearchCityContextType | null>(
  null,
);

export const SearchCityProvider = ({ children }: { children: ReactNode }) => {
  const [searchCity, setSearchCity] = useState<string | null>(null);

  return (
    <SearchCityCotenxt.Provider value={{ searchCity, setSearchCity }}>
      {children}
    </SearchCityCotenxt.Provider>
  );
};
