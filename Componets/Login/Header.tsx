import { Select } from "@chakra-ui/react";
import { Box } from "@chakra-ui/react";



export function Header() {
  return (
    <>
      <header>
         
        
        
        <nav className="navagation" >
          <Box bg="black"  w="100%" p={4} color="white" >
            This is the Box
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">
                  Produtos{" "}
                  <Select placeholder="Select option">
                    <option value="option1">Option 1</option>
                    <option value="option2">Option 2</option>
                    <option value="option3">Option 3</option>
                    <option value="option4">Option 4</option>
                  </Select>
                </a>
              </li>
              <li>
                <a href="#">Minha Conta</a>
              </li>
              <li>
                <a href="#">Favoritos</a>
              </li>
            </ul>
          </Box>
        </nav>
        
      </header>
    </>
  );
}
