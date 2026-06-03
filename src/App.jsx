import { Suspense, useState } from "react";
import "./App.css";

import Navbar from "./components/navbar/Navbar";
import Banner from "./components/homepage/banner/Banner";
import Stats from "./components/homepage/stats/Stats";
import Products from "./components/homepage/products/Products";
import Steps from "./components/homepage/steps/Steps";
import Pricing from "./components/homepage/pricing/Pricing";
import Footer from "./components/homepage/footer/Footer";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const fetchProducts = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const productsPromise = fetchProducts();

  const [cart, setCart] = useState([]);

  return (
    <>
      <Navbar cart={cart} />

      <Banner />

      <Stats />

      <Suspense fallback={<span>Loading...</span>}>
        <Products
          productsPromise={productsPromise}
          cart={cart}
          setCart={setCart}
        />
      </Suspense>

      <Steps />

      <Pricing />

      <Footer />

      <ToastContainer />
    </>
  );
}

export default App;