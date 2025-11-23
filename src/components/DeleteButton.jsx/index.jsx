import { useNavigate } from "react-router-dom";
import useStock from "../../hooks/useStock"
import PropTypes from "prop-types"
import styles from "./styles.module.css"

DeleteButton.propTypes = {
    itemId: PropTypes.string.isRequired,
    ItemName: PropTypes.string          
}   
export default function DeleteButton({ itemId, ItemName = "o item" }) {
    const { deleteItem } = useStock()
    const navigate = useNavigate()

    const handleDelete = () => {
        if(confirm(`Tem certeza que deseja excluir ${ItemName}?`)) {
            deleteItem(itemId)
            navigate("/items")
        }
    }

    return (
        <button
            className={styles.btnRemove}
            onClick={handleDelete}
        >
            Excluir
        </button>
    )
}