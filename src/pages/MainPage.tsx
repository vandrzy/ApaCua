import SearchBar from "../components/SearchBar";
import { useSearchCity } from "../hooks/useSearchCity";

const MainPage = () => {
  const { SearchCity } = useSearchCity();

  return (
    <div>
      <SearchBar />
    </div>
  );
};

export default MainPage;
