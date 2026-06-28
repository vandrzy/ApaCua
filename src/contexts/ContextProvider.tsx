import type { ReactNode } from "react";
import { SearchCityProvider } from "./SearchCityContext";
import { WeatherProvider } from "./WeatherContext";

const ContextProvider = ({ children }: { children: ReactNode }) => {
  return (
    <SearchCityProvider>
      <WeatherProvider>{children}</WeatherProvider>
    </SearchCityProvider>
  );
};

export default ContextProvider;
