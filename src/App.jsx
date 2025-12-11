//import des outils liés  de react dom
import AppRoutes from "./router/AppRouter"; 
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
      <BrowserRouter> 
        <AppRoutes/>
      </BrowserRouter>
      
  );
}

export default App;
