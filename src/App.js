import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

import Header from './components/header';
import CartPage from './pages/cart';
import ProductPage from './pages/product';
import LoginPage from './pages/login';
import HomePage from './pages/home';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import ScrollToTop from './components/general/ScrollToTop'; // <-- Scroll button import

import './App.scss';

function App() {
  return (
    <Router>
      <Header />
      <ScrollToTop /> {/* <-- Add scroll to top button just after header */}
      <div className="page-container">
        <Switch>
          <Route exact path="/cart">
            <CartPage />
          </Route>
          <Route exact path="/product/:productId">
            <ProductPage />
          </Route>
          <Route exact path="/login">
            <LoginPage />
          </Route>
          <Route>
            <HomePage />
          </Route>
        </Switch>
      </div>
      <ToastContainer autoClose={900} position="top-right" /> {/* Fast notifications */}
    </Router>
  );
}

export default App;
