import "./App.css";
import { Router } from "./routes/Routes";
import { LanguageProvider } from "./Context/LanguageContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <LanguageProvider>
        <Router />
      </LanguageProvider>
      <ToastContainer />
    </>
  );
}
export default App;
