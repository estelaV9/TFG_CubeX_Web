import styles from "./Logo.module.css";

{/* PASAMOS EL TAMAÑO COMO PARAMETRO POR SI UTILIZAMOS EL MISMO COMPONENTE PERO EN TAMAÑOS DIFERENTES */}
const Logo = ({size = "clamp(4rem, 2rem + 8.9vw, 10rem)"}) => {
    return (
        <span className={styles.logoTexto} data-text="CubeX" style={{fontSize: size}}>
            CubeX
        </span>
    );
};

export default Logo;