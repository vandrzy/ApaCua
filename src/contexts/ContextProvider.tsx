import type { ReactNode } from "react";
import { SearchCityProvider } from "./SearchCityContext";

const ContextProvider = ({ children }: { children: ReactNode }) => {
  return <SearchCityProvider>{children}</SearchCityProvider>;
};

export default ContextProvider;
