import { useState } from "react";

const saveToStorage = (items) => {
    localStorage.setItem("stock-items", JSON.stringify(items));
}

export default function useItemsStorage() {
    const [items, setItems] = useState(() => {
        const storedItems = localStorage.getItem("stock-items")

        if(storedItems) { 
            return JSON.parse(storedItems)
        }

        return []
    })

    const addItem = (itemData) => {
        const newItem = { 
            ...itemData, 
            id: crypto.randomUUID(),
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const newItemsArray = [...items, newItem];
        setItems(newItemsArray);
        saveToStorage(newItemsArray);
    }

    const removeItem = (id) => {
        const newItemsArray = items.filter(item => item.id !== id)
        setItems(newItemsArray)
        saveToStorage(newItemsArray)
    }        
    

    const updateItem = (idItemToEdit, updatedData) => {
        const newItemsArray = items.map(item => {
            
            if (item.id === idItemToEdit) {
                return { 
                    ...item, 
                    ...updatedData, 
                    updatedAt: new Date() 
                };
            }
            
            return item;
        });
        
        setItems(newItemsArray);
        saveToStorage(newItemsArray);
    }

    return { items, addItem, removeItem, updateItem}
}