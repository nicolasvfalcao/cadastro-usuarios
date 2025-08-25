import { Route, Routes } from "react-router-dom";
import { Home } from "../pages/Home";
import Login from "../Componets/Login/Login";
import { Produtos } from "../pages/Produtos";


export function AppRoutes() {
  return (
    <Routes>
      <Route path="/Home" element={<Home />} />

      <Route
        path="/"
        id="/login"
        element={
          <div className="App">
            {" "}
            <Login />
          </div>
        }
      ></Route>

      <Route path="/Produtos" element={<Produtos />}></Route>
    </Routes>
  );
}
