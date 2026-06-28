import ContextProvider from "./contexts/ContextProvider";
import MainPage from "./pages/MainPage";

const App = () => {
  return (
    <div className="bg-[#FFF7ED]">
      <ContextProvider>
        <MainPage />
      </ContextProvider>
    </div>
  );
};

export default App;
