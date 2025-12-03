import { Link } from "react-router-dom";
import Nav from "../Nav/Nav";
import logo from "/images/logo.jpg";
import styles from "./Header.module.css";
const Header = () => {

  return (
    <header className={styles.header}>
        <Link to="/">
        <img src={logo} alt="Roless Logo"  />
        </Link>
        <Nav/>
       
    </header>
   
  )
}

export default Header