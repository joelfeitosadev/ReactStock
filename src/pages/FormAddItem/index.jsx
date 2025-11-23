import { useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import styles from "./styles.module.css"
import useStock from "../../hooks/useStock"
import StockItem from "../../entities/StockItem"

const defaultItem = {
    name: "",
    description: "",
    quantity: 0,
    price: 0,
    category: ""
}

export default function FormAddItem() {
    const [ item, setItem ] = useState(defaultItem)
    const { items, addItem, updateItem } = useStock() 
    const navigate = useNavigate()
    const { itemId } = useParams()

    useEffect(() => {
        if (itemId) {
            const itemToEdit = items.find(item => item.id === itemId)
            if (itemToEdit) {
                setItem(itemToEdit)
            }
        }
    }, [itemId, items, setItem])

    const handleChange = (e) => {
        setItem(currentState => ({
            ...currentState,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = (ev) => {
        ev.preventDefault()    

        if (itemId) {
            updateItem(itemId, item)
            navigate("/items")
        } else {
            const validItem = new StockItem(item)
            addItem(validItem)         
            setItem(defaultItem)
            navigate("/items")
        }               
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