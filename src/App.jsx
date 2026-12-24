import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home.jsx';
import About from './Pages/About/About.jsx';
import Menu from './Pages/Menu/Menu.jsx';
import Contact from './Pages/Contact/Contact.jsx';
import Cart from './Pages/Cart/Cart.jsx';
import SignUp from './Component/Sign Up/SignUp.jsx'
import Footer from './Component/Footer/Footer.jsx';
import PrivateRoute from './Component/PrivateRoute/PrivateRoute.jsx';
import VerifyPaymentPage from './Pages/VerifyPaymentPage/VerifyPaymentPage.jsx';
import { MyOrderPage } from './Pages/MyOrderPage/MyOrderPage.jsx';
import CheckoutPage from './Pages/ChecoutPage/CheckoutPage.jsx';


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Home />} />
        <Route path='/signup' element={<SignUp />} />

        {/*PAYMENT VERIFICATION PAGE*/}
        <Route path='/myorder/verify' element={<VerifyPaymentPage />}/>
         
        <Route path='/cart' element={ <PrivateRoute> 
          <Cart />
           </PrivateRoute>} />

        {/*CHECKOUT PAGE*/}
        <Route path ='/checkout' element={ <PrivateRoute>
          <CheckoutPage /> 
          </PrivateRoute> }  />

          {/*MYORDER PAGE*/}
        <Route path='/myorder' element={ <MyOrderPage />} />
          
      </Routes>
      <Footer />
    </>
  )
}
export default App