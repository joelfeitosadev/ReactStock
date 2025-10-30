import styles from "./styles.module.css"
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <>
            <header className={styles.header}>
                <h2>REACT STOCK</h2>
                <nav>
                    <Link to="/">Início</Link>
                    <Link to="/items">Items</Link>
                </nav>
            </header>
        </>
    )
}