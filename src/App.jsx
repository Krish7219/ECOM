import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/auth';
import { CartProvider } from './context/cart';
import { UserProvider } from './context/user';
import { DemandProvider } from './context/demand';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import Subscription from './pages/Subscription';
import VendorInsights from './pages/VendorInsights';
import Privacy from './pages/Privacy';
import DigitalMarketing from './pages/DigitalMarketing';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <UserProvider>
            <DemandProvider>
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route
                    path="/checkout"
                    element={
                      <ProtectedRoute>
                        <Checkout />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/subscription"
                    element={
                      <ProtectedRoute>
                        <Subscription />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor-insights"
                    element={
                      <ProtectedRoute>
                        <VendorInsights />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/digital-marketing" element={<DigitalMarketing />} />
                </Routes>
              </Layout>
            </DemandProvider>
          </UserProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
