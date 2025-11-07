import { useParams, Link, useNavigate } from "react-router-dom"
import styles from "./styles.module.css"
import useItemsStorage from "../../hooks/useItemsStorage"

function formatedDate(dateString) {
    if (!dateString) {
        return "N/A";
    }

    const date = new Date(dateString)
    if (isNaN(date.getTime())) {
        return "Data inválida"; 
    }
    return date.toLocaleDateString() + " às " + date.toLocaleTimeString()
}

export default function Item() {
    const { itemId } = useParams()
    const { items, removeItem } = useItemsStorage()
    const item = items.find(item => item.id === itemId)

    const handleRemove = () => {
        if (confirm("Tem certeza que deseja excluir este item?")) {
            removeItem(item.id)
            navigate("/items") 
        }
    }

    if (!item) {
        return (
            <>
                <h2>Item não encontrado.</h2>
                <Link to="/items">Voltar para o estoque</Link>
            </>
        )
    }

    return(
        <div className={styles.itemWrapper}>
            
            <div className={styles.header}>
                <h5>{item.name}</h5>
                <div>
                    <Link to={`/items/${item.id}/edit`}>
                        <button className={`${styles.btn} ${styles.btnUpdate}`}>Atualizar</button>
                    </Link>
                    <button className={`${styles.btn} ${styles.btnDelete}`} onClick={handleRemove}>Excluir</button>
                </div>
            </div>

            <div className={styles.infoBoxes}>
                <div className={styles.infoBox}>
                    <p>Categoria: {item.category}</p>
                </div>
                <div className={styles.infoBox}>
                    <p>Quantidade em estoque: {item.quantity}</p>
                </div>
                <div className={styles.infoBox}>
                    <p>Preço: R$ {item.price}</p>
                </div>
            </div>

            <p>{item.description}</p>
            
            <div className={styles.timestamps}>
                <p>Cadastrado em: {formatedDate(item.createdAt)}</p>
                <p>Atualizado em: {formatedDate(item.updatedAt)}</p>
            </div>
            
        </div>
    )
}