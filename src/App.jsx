
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter,   Routes, Route } from "react-router";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Customer from "./pages/Customer";
import Order from "./pages/Order";
import Product from "./pages/Product";
import Navigation from './Component/navigation';

function App() {
 

  return (
     <>
      <div className="App-content">
        <BrowserRouter>
        <Navigation/>
        <Routes>
           <Route path="/" element={<Home/>}/>
             <Route path="/player" element={<Category/>}/>
            <Route path="/question" element={<Customer/>}/>
             <Route path="/option" element={<Order/>}/>
              <Route path="/result" element={<Product/>}/>
        </Routes>
        </BrowserRouter>
       
      </div>
     
    </>
    
  )
}

export default App
