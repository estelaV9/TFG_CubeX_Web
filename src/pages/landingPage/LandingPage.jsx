import styles from "./LandingPage.module.css";
import Navbar from "../../components/navbar/navbar.jsx";
import Hero from "../../components/hero/hero.jsx";

const LandingPage = () => {
    return (
        <main className={styles.landing}>
            <Navbar/>
            <Hero/>
        </main>
    );
};

export default LandingPage;