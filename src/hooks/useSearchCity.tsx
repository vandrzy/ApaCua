import { useContext } from "react";
import { SearchCityCotenxt } from "../contexts/SearchCityContext";

export const useSearchCity = () => {
  const context = useContext(SearchCityCotenxt);
  if (!context) {
    throw new Error("Context tidak ada");
  }

  return context;
};
