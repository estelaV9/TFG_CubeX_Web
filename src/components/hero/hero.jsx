import styles from "./Hero.module.css";
import cubixInspectionImg from "../../assets/cubix/cubix_inspection.png";

const Hero = () => {
    return (
        <div className={styles.heroFlex}>
            <div className={styles.contenido}>
                <h1 className={`${styles.titleContenido} ${styles.boldText}`}>Gira. Resuelve. Repite</h1>
                <p className={styles.descripcionContenido}><span className={styles.boldText}>Cronometra</span> tus
                    resoluciones, <span className={styles.boldText}>guarda</span> tus tiempos y <span
                        className={styles.boldText}>supera</span> tus propios récords</p>
                <p className={styles.descripcionContenido}>Todo en un mismo lugar</p>

                <div className={styles.inicioBtt}>
                    <p>Desafía tu tiempo</p>
                </div>
            </div>
            <div className={styles.imgCubixContenido}>
                <img src={cubixInspectionImg} alt={"imagen Cubix inspeccionando el cubo"}/>
            </div>
        </div>
    )
}

export default Hero;