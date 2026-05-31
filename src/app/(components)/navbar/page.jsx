import { Search } from "lucide-react";
import styles from "./navbar.module.css";

const Navbar = () => {

    return ( 
        <div className={styles.navbar}>
            <div className={styles.mainContainer}>
                <div className={styles.navContainer1}>
                    <img className={styles.navLogo} src="/img/logo.png" alt="logo" />
                    <div className={styles.navLinks}>
                        <li>Home</li>
                        <li>Departments</li>
                        <li>Welcome Center</li>
                        <li>Elibrary</li>
                        <li>Feedback</li>
                    </div>
                </div>
                <div className={styles.navContainer2}>
                    <Search />
                    <div className="navBtn">
                        GIVE NOW
                    </div>
                </div>
            </div>
        </div>
        
    );
}
 
export default Navbar;