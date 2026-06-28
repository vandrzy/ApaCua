import { createContext, useState, type ReactNode } from "react";
import type { WeatherResponse } from "../types/weather";

type WeatherContextType = {
  weather: WeatherResponse | null;
  setWeather: React.Dispatch<React.SetStateAction<WeatherResponse | null>>;
};

export const WeatherContext = createContext<WeatherContextType | undefined>(
  undefined,
);

export const WeatherProvider = ({ children }: { children: ReactNode }) => {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);

  return (
    <WeatherContext.Provider
      value={{
        weather,
        setWeather,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};
