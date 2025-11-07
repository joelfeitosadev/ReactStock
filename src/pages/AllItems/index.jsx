import styles from './styles.module.css'
import useItemsStorage from "../../hooks/useItemsStorage"
import { Link, useNavigate } from "react-router-dom"

export default function AllItems() {
    const { items, removeItem, updateItem } = useItemsStorage()
    const navigate = useNavigate()

    const handleRemove = (id) => {
        if (confirm("Tem certeza que deseja excluir este item?")) {
            removeItem(id)
            navigate("/items") 
        }
    }

    return (
        <>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Em Estoque</th>
                        <th>Categoria</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.quantity}</td>
                            <td>{item.category}</td>
                            <td>
                                <Link to={`/items/${item.id}`}>
                                    <button className={styles.btnSee}>Ver</button>
                                </Link>
                                <Link to={`/items/${item.id}/edit`}>
                                    <button className={styles.btnUpdate} onClick={() => updateItem(item)}>
                                        Atualizar
                                    </button>
                                </Link>
                                <button className={styles.btnRemove} onClick={() => handleRemove(item.id)}>
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}