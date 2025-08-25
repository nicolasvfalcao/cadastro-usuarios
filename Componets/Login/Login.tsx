import "./Login.css";
import { Button } from "@chakra-ui/react";
import { Input } from "@chakra-ui/react";
import { Box } from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";

const BaseUL = "http://192.168.1.9:3000";

const Login = () => {
  // State único para controlar os inputs
  const [formData, setFormData] = useState<{
    email: string;
    password: string;
  }>({
    email: "",
    password: "",
  });

  const handleLogin = async (datas: { email: string; password: string }) => {
    try {
       const response = await axios.post(`${BaseUL}/auth/login`, datas);
       localStorage.setItem("accessToken", response.data.access_token);
        window.location.href = "/Home"
      console.log("batata")
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <Box bg="none" w="100%" p={4} color="white">
        <h1>Realize seu cadastro</h1>

        <div className="input-field">
          <Input
            type="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
        </div>

        <div className="input-field">
          <Input
            type="password"
            placeholder="Senha"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />
        </div>

        <Button
          onClick={() => handleLogin(formData)}
          type="submit"
          style={{
            width: "100%",
            height: "50px",
            background: "white",
            border: "none",
            borderRadius: "40px",
            
          }}
        >
          LOGIN
        </Button>
          <br />
          <br />
        <Button
          onClick={() => {
            const token = localStorage.getItem("accessToken");
            console.log(token);
          }}
          type="submit"
          style={{
            width: "100%",
            height: "50px",
            background: "white",
            border: "none",
            borderRadius: "40px",
            
            
          }}
        >
          VER TOKEN
        </Button>
      </Box>
    </div>
  );
};

export default Login;
