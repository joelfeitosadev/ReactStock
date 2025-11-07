import styles from "./styles.module.css"
import { NavLink} from "react-router-dom";

export default function Header() {
    const getNavLinkClass = ({ isActive }) => {
            return `${styles.navLink} ${isActive ? styles.activeLink : ""}`
        }
        
    return (
        <>
            <header className={styles.header}>
                <NavLink to="/" className={styles.navLinkLogo}>
                    <h2>REACT STOCK</h2>
                </NavLink>
                <nav>
                    <NavLink to="/"  end className={getNavLinkClass}>Início</NavLink>
                    <NavLink to="/items" className={getNavLinkClass}>Items</NavLink>
                </nav>
            </header>
        </>
    )
}