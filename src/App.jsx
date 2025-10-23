import { BrowserRouter, Routes, Route } from "react-router-dom";
import styles from "./App.module.css";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import ItemDetailContainer from "./components/ItemDetailContainer/ItemDetailContainer";
import ItemListContainer from "./components/ItemListContainer/ItemListContainer";
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'
import { CartProvider } from "./context/CartContext/CartProvider";

function App() {
  return (
    <>
      <BrowserRouter>
        <CartProvider>
          <div className={styles.app}>
            <Header />
            <WhatsAppButton />
            <Routes>
              <Route
                path="/"
                element={
                  <ItemListContainer
                    titulo={"Indumentaria Femenina"}
                  />
                }
              />
              <Route path="/detail/:id" element={<ItemDetailContainer />} />
            </Routes>
           
            <Footer />
             
          </div>
        </CartProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
