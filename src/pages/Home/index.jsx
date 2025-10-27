import styles from "./styles.module.css"

export default function Home() {
    return (
        <>
            <main className={styles.main}>            
                <h4>Dashboard</h4>
                <section className={styles.content}>
                    <div className={styles.div1}>
                        <p>Diversidade de itens</p>
                    </div>
                    <div className={styles.div2}>
                        <p>Inventário total</p>
                    </div>
                    <div className={styles.div3}>
                        <p>Itens recentes</p>
                    </div>
                    <div className={styles.div4}>
                        <p>Itens acabando</p>
                    </div>
                    <table className={styles.table1}>
                        <thead>
                            <tr>
                                <th>Itens Recentes</th>
                                <th>Açôes</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>linha 1</td>
                            </tr>
                            <tr>
                                <td>linha 2</td>
                            </tr>
                        </tbody>
                    </table>
                    <table className={styles.table2}>
                        <thead>
                            <tr>
                                <th>Itens Acabando</th>
                                <th>Qtd.</th>
                                <th>Açôes</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>linha 1</td>
                            </tr>
                            <tr>
                                <td>linha 2</td>
                            </tr>
                        </tbody>
                    </table>
                </section>
            </main>
        </>
    )
}