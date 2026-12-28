import styles from "./Logo.module.css";

{/* PASAMOS EL TAMAÑO COMO PARAMETRO POR SI UTILIZAMOS EL MISMO COMPONENTE PERO EN TAMAÑOS DIFERENTES */}
const Logo = ({size = "4em"}) => {
    return (
        <span className={styles.logoTexto} data-text="CubeX" style={{fontSize: size}}>
            CubeX
        </span>
    );
};

export default Logo;