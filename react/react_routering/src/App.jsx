import Header from "./components/Header";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { BrowserRouter ,Routes,Route } from "react-router-dom";

const App = () => {
  return (
    <>

    <BrowserRouter>
     <Header/>
    
     <Routes>
      
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      </Routes>
    </BrowserRouter>
     
      <Login/>
      <Register/>
    </>
  );
};

export default App;