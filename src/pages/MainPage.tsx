import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import { useSearchCity } from "../hooks/useSearchCity";
import axios from "axios";
import { useWeather } from "../hooks/useWeather";
import type { Location } from "../types/location";

const MainPage = () => {
  const { searchCity } = useSearchCity();
  const { setWeather, weather } = useWeather();
  const [location, setLocation] = useState<Location | null>(null);
  useEffect(() => {
    if (!searchCity) return;
    const getLocation = async () => {
      try {
        const response = await axios.get(
          "https://geocoding-api.open-meteo.com/v1/search",
          {
            params: {
              name: searchCity,
            },
          },
        );

        if (response.data.results?.length) {
          setLocation(response.data.results[0]);
        } else {
          setLocation(null);
          return;
        }

        const weatherResponse = await axios.get(
          "https://api.open-meteo.com/v1/forecast",
          {
            params: {
              latitude: location?.latitude,
              longitude: location?.longitude,
              current: [
                "temperature_2m",
                "weather_code",
                "relative_humidity_2m",
                "wind_speed_10m",
              ].join(","),
            },
          },
        );
        if (weatherResponse.data) {
          setWeather(weatherResponse.data);
        } else {
          setWeather(null);
          return;
        }
      } catch (error) {
        console.error(error);
        setLocation(null);
      }
    };

    getLocation();
  }, [searchCity]);

  return (
    <div>
      <SearchBar />
    </div>
  );
};

export default MainPage;
