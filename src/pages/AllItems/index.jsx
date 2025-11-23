import styles from './styles.module.css'
import useItemsStorage from "../../hooks/useItemsStorage"
import { Link } from "react-router-dom"
import DeleteButton from '../../components/DeleteButton.jsx'

export default function AllItems() {
    const { items, removeItem, updateItem } = useItemsStorage()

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
                                <DeleteButton itemId={item.id} itemName={item.name} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}