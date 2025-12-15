import { Product } from './components/Product'
import { Route , Routes } from "react-router-dom";
import { AddProduct } from './components/AddNewProduct';

function App() {

  return (
    <>
     <Routes>
      <Route path="/" element={<Product />} />
      <Route path="/AddNewProduct" element={<AddProduct />} />
    </Routes>
    </>
  )
}

export default App
