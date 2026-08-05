import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import Footer from "./components/Footer";
import AppRouter from "./routes/AppRouter";
import { useThemeStore } from "./store/useThemeStore";

function App() {
  const theme = useThemeStore(
    (state) => state.theme,
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme,
    );
  }, [theme]);

  return (
    <>
        <Navbar />

        <AppRouter />

        <Footer />

        <Toast />
    </>
  );
}

export default App;