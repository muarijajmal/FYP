import React from "react";
import { Route, Routes } from "react-router-dom";
import { MarketHomePage } from "../../Pages/MarketplacePage/MarketHomePage/MarketHomePage";
import { MainLayout } from "./Home/MainLayout";
import { ShoppingCartPage } from "../../Pages/MarketplacePage/ShoppingCartPage/ShoppingCartPage";
import { CheckoutPage } from "../../Pages/MarketplacePage/CheckoutPage/CheckoutPage";
import { WishlistPage } from "../../Pages/MarketplacePage/WishlistPage/WishlistPage";
import { OrderTrackingPage } from "../../Pages/MarketplacePage/OrderTrackingPage/OrderTrackingPage";
import { SellerProfilePage } from "../../Pages/MarketplacePage/SellerProfilePage/SellerProfilePage";
import { ProductDetailPage } from "../../Pages/MarketplacePage/ProductDetailPage/ProductDetailPage";
import { CategoryProductsPage } from "../../Pages/MarketplacePage/CategoryProductsPage/CategoryProductsPage";
import { CartProvider } from "../../Pages/Contexts/CartContext";
import { SellerOrders } from "../../Pages/Dashboards/SellerPages/SellerOrdersPage/SellerOrders";
import { ProtectedRoute } from "../ProtectedRoute";

const MarketLayout = () => {
  return (
    <>
      <CartProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/markethomepage" element={<MarketHomePage />} />
            <Route
              path="/marketplace/cart"
              element={
                <ProtectedRoute>
                  <ShoppingCartPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/marketplace/checkout"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/marketplace/wishlist"
              element={
                <ProtectedRoute>
                  <WishlistPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/marketplace/category/:categoryId"
              element={<CategoryProductsPage />}
            />
            <Route
              path="/marketplace/order-tracking/:orderId"
              element={<OrderTrackingPage />}
            />

            <Route
              path="/marketplace/seller/:id"
              element={<SellerProfilePage />}
            />
            <Route
              path="/marketplace/product/:id"
              element={<ProductDetailPage />}
            />

            <Route path="/market/invoice" element={<SellerOrders />} />
          </Route>
        </Routes>
      </CartProvider>
    </>
  );
};

export { MarketLayout };
