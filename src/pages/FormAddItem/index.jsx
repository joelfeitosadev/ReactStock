import { useNavigate } from "react-router-dom"
import styles from "./styles.module.css"
import useItem from "../../hooks/useItem" 
import useItemsStorage from "../../hooks/useItemsStorage"

export default function FormAddItem() {
    const { item, setItem } = useItem()
    const { addItem } = useItemsStorage() 
    const navigate = useNavigate()

    const handleChange = (e) => {
        setItem(currentState => ({
            ...currentState,
            [e.target.name]: e.target.value
        }))
    }
    const handleSubmit = (ev) => {
        ev.preventDefault()         
        addItem(item)         
        setItem({ name: "", quantity: "", price: "", category: "", description: "" })
        navigate("/items") 
    }

    return(
        <>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={`${styles.formGroup} ${styles.nameArea}`}>
                    <label htmlFor="name">Nome</label>
                    <input 
                        type="text" 
                        name="name" 
                        id="name"
                        value={item.name}
                        onChange={handleChange}
                    />
                </div>

                <div className={`${styles.formGroup} ${styles.quantityArea}`}>
                    <label htmlFor="quantity">Quantidade</label>
                    <input 
                        type="number" 
                        name="quantity" 
                        id="quantity"
                        value={item.quantity}
                        onChange={handleChange}
                    />
                </div>

                <div className={`${styles.formGroup} ${styles.priceArea}`}>
                    <label htmlFor="price">Preço</label>
                    <input 
                        type="number" 
                        name="price" 
                        id="price"
                        value={item.price}
                        onChange={handleChange}
                    />
                </div>

                <div className={`${styles.formGroup} ${styles.categoryArea}`}>
                    <label htmlFor="category">Categoria</label>
                    <input 
                        type="text" 
                        name="category" 
                        id="category"
                        value={item.category}
                        onChange={handleChange}
                    />
                </div> 

                <div className={`${styles.formGroup} ${styles.descriptionArea}`}>
                    <label htmlFor="description">Descrição</label>
                    <textarea 
                        name="description" 
                        id="description" 
                        rows="6"
                        value={item.description}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <button type="submit" className={styles.saveButton}>
                    Salvar
                </button>
            </form>
        </>
    )
}