import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppRoutes } from "./routes";

function App() {
  return (
    <>
      <BrowserRouter>
       <AppRoutes/>
      </BrowserRouter>
    </>
  );
}

<BrowserRouter>
  <Routes>
    <Route></Route>
  </Routes>
</BrowserRouter>;

export default App;
