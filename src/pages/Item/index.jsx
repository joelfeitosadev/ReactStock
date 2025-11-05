import styles from "./styles.module.css"

export default function Item() {
    return(
        <div className={styles.itemWrapper}>
            
            {/* Linha 1: Título e Botões */}
            <div className={styles.header}>
                <h5>titulo</h5>
                <div>
                    <button className={`${styles.btn} ${styles.btnUpdate}`}>Atualizar</button>
                    <button className={`${styles.btn} ${styles.btnDelete}`}>Excluir</button>
                </div>
            </div>

            {/* Linha 2: Caixas de Informação */}
            <div className={styles.infoBoxes}>
                <div className={styles.infoBox}>
                    <p>Categoria: {}</p>
                </div>
                <div className={styles.infoBox}>
                    <p>Quantidade em estoque: {}</p>
                </div>
                <div className={styles.infoBox}>
                    <p>Preço: R$ {}</p>
                </div>
            </div>

            {/* Linha 3: Descrição */}
            <p>Descrição</p>
            
            {/* Linha 4: Timestamps */}
            <div className={styles.timestamps}>
                <p>Cadastrado em: {}</p>
                <p>Atualizado em: {}</p>
            </div>
            
        </div>
    )
}