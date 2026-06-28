import SearchBar from "../components/SearchBar";
import ContextProvider from "../contexts/ContextProvider";

const MainPage = () => {
  return (
    <div>
      <ContextProvider>
        <SearchBar />
      </ContextProvider>
    </div>
  );
};

export default MainPage;
