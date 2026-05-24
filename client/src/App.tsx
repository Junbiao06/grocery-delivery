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
import AdminLayout from "@/features/admin/layouts/AdminLayout";
import AdminDashboard from "@/features/admin/pages/AdminDashboard";
import AdminProducts from "@/features/admin/pages/AdminProducts";
import AdminProductForm from "@/features/admin/pages/AdminProductForm";
import AdminOrders from "@/features/admin/pages/AdminOrders";
import AdminDeliveryPartners from "@/features/admin/pages/AdminDeliveryPartners";
import DeliveryLogin from "@/features/delivery/pages/DeliveryLogin";
import DeliveryLayout from "@/features/delivery/layouts/DeliveryLayout";
import DeliveryDashboard from "@/features/delivery/pages/DeliveryDashboard";

const App = () => {
  return (
    <>
      <AppToaster />
      <ScrollToTop />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/new" element={<AdminProductForm />} />
          <Route path="products/:id/edit" element={<AdminProductForm />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route
            path="delivery-partners"
            element={<AdminDeliveryPartners />}
          />
        </Route>
        <Route path="/delivery/login" element={<DeliveryLogin />} />
        <Route path="/delivery" element={<DeliveryLayout />}>
          <Route index element={<DeliveryDashboard />} />
        </Route>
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
