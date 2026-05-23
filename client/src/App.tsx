import { Route, Routes } from "react-router-dom";
import AppToaster from "@/components/ui/AppToaster";
import Login from "@/features/auth/pages/Login";
import AppLayout from "@/layouts/AppLayout";
import Home from "@/features/home/pages/Home";
import Products from "@/features/products/pages/Products";
import ProductPage from "@/features/products/pages/ProductPage";
import SearchResults from "@/features/search-result/pages/SearchResults";
import FlashDeals from "@/features/flash-deals/pages/FlashDeals";
import Checkout from "@/features/checkout/pages/Checkout";
import MyOrders from "@/features/orders/pages/MyOrders";
import OrderTracking from "@/features/orders/pages/OrderTracking";
import Addresses from "@/features/addresses/pages/Addresses";
import ProtectedRoute from "@/components/ProtectedRoute";
import ScrollToTop from "@/components/ScrollToTop";

const App = () => {
  return (
    <>
      <AppToaster />
      <ScrollToTop />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductPage />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="deals" element={<FlashDeals />} />
          <Route element={<ProtectedRoute />}>
            <Route path="checkout" element={<Checkout />} />
            <Route path="orders" element={<MyOrders />} />
            <Route path="orders/:id" element={<OrderTracking />} />
            <Route path="addresses" element={<Addresses />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;
