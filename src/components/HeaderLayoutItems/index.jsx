import styles from "./styles.module.css"
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <>
            <header className={styles.header}>
                <h4>Stock Items</h4>
                <nav>
                    <a href="#">Todos os itens</a>
                    <a href="#">Novo item</a>
                </nav>
            </header>
        </>
    )
}