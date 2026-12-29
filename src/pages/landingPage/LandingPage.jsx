import styles from "./LandingPage.module.css";
import Navbar from "../../components/navbar/navbar.jsx";

const LandingPage = () => {
    return (
        <main className={styles.landing}>
            <Navbar/>
        </main>
    );
};

export default LandingPage;