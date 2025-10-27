import styles from "./styles.module.css"

export default function Header() {
    return (
        <>
            <header className={styles.header}>
                <h2>REACT STOCK</h2>
                <nav>
                    <a href="#">Início</a>
                    <a href="#">Items</a>
                </nav>
            </header>
        </>
    )
}