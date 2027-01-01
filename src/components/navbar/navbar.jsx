import logoImg from "../../assets/app_logo.png";
import Logo from "../logo/Logo.jsx";
import styles from './navbar.module.css';
import burgerIconSrc from "../../assets/icon/burgerIcon.png";
import crossIconSrc from "../../assets/icon/crossIcon.png";
import {useState} from "react";

const navbarlinks = [
    {id: 1, title: "Inicio", link: "/"},
    {id: 2, title: "Iniciar sesión", link: "/"},
    {id: 3, title: "Registrarse", link: "/"}
] // CREAMOS UN ARRAY DE OBJETOS PARA LOS LINKS


const Navbar = () => {
// VARIABLES PARA EL BOTON DE HAMBURGUESA
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav>
            <div className={`${styles.navbarFlex} ${styles.displayFlex}`}>
                {/* LOGO + NOMBRE DE LA APP*/}
                <div className={styles.displayFlex}>
                    <img className={styles.logoImg} src={logoImg} alt="Logo del sitio web"/>
                    <Logo/>
                </div>


                {/* BOTON HAMBURGUESA */}
                <button type={"button"} className={styles.burgerBtt} onClick={() => setIsOpen((!isOpen))}
                        aria-label={isOpen ? "Cerrar menu" : "Abrir menu"} aria-expanded={isOpen}>
                    <img src={burgerIconSrc} alt="" className={`${styles.burgerIcon} ${isOpen ? styles.oculto : ""}`}/>
                    <img src={crossIconSrc} alt="" className={`${styles.burgerIcon} ${isOpen ? "" : styles.oculto}`}/>
                </button>


                {/* MENU DEL NAVBAR */}
                <div className={`${styles.menu} ${isOpen ? styles.open : ""}`}>
                    <ul className={styles.navbarLinks}>
                        {navbarlinks.map((link) => (
                            // CADA ELEMENTO TIENE QUE SER UNICO POR ESO USAMOS KEY
                            <li key={link.id}>
                                <a href={link.link}>{link.title}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;