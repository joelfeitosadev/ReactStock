import styles from "./styles.module.css"
import { NavLink } from "react-router-dom";

export default function Header() {
    const getNavLinkClass = ({ isActive }) => {
        return `${styles.navLink} ${isActive ? styles.activeLink : ""}`
    }

    return (
        <>
            <header className={styles.header}>
                <h4>Stock Items</h4>
                <nav>
                    <NavLink to="/items" end className={getNavLinkClass}>
                        Todos os itens
                    </NavLink>
                    
                    <NavLink to="/items/new" className={getNavLinkClass}>
                        Novo Item
                    </NavLink>
                </nav>
            </header>
        </>
    )
}