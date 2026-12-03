import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.page";
import Product from "./pages/product.page";
import Customer from "./pages/Customer.page";


export default function Router(){

    return(
        <>
         <div>
            <BrowserRouter>
              <Routes>
                <Route index element={<Home/>}></Route>
                <Route path='products' element={<Product/>}></Route>
                <Route path='customers' element={<Customer/>}/>
                <Route path='products/:prod_id' element={<Product/>}></Route>
                <Route path='*' element={<h1>Page Not Found</h1>}></Route>
              </Routes>
            </BrowserRouter>
         </div>
        </>
    )
}