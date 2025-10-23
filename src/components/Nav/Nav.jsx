import { Link } from "react-router-dom";
import styles from "./Nav.module.css";
import { FiShoppingCart } from "react-icons/fi";
import { useCartContext } from "../../context/CartContext/useCartContext";


const Nav = () => {
  const { getTotalItems } = useCartContext();

  return (
    <nav className={styles.nav}>
      <ul className={styles.navList}>
        <li>
          <Link to="/category/pulseras" className={styles.navLink}>
            Set
          </Link>
        </li>
        <li>
          <Link to="/category/cintos" className={styles.navLink}>
            Calzas
          </Link>
        </li>
        <li>
          <Link to="/category/collares" className={styles.navLink}>
            Remeras
          </Link>
        </li>
        <li>
          <Link to="/category/billeteras" className={styles.navLink}>
            Medias
          </Link>
        </li>
        

        {/* Carrito con contador */}
        <li className={styles.cart}>
          <Link to="/carrito" className={styles.cartLink}>
            <FiShoppingCart className={styles.cartIcon} />
            {getTotalItems() > 0 && (
              <span className={styles.cartNumber}>{getTotalItems()}</span>
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
