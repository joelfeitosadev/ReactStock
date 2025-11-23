import { createContext, useState } from "react";
import PropTypes from "prop-types";

export const StockContext = createContext({});

StockContextProvider.propTypes = {
  children: PropTypes.node
}

export function StockContextProvider({ children }) {
  const [items, setItems] = useState(() => {
    const storedItems = localStorage.getItem('stock-items');
    if (!storedItems) return [];
    return JSON.parse(storedItems);
  });

  const addItem = (item) => {
    setItems(current => {
      const updatedItems = [item, ...current];
      localStorage.setItem('stock-items', JSON.stringify(updatedItems));
      return updatedItems;
    });
  };

  const deleteItem = (itemId) => {
    setItems(current => {
      const updatedItems = current.filter(item => item.id !== itemId);
      localStorage.setItem('stock-items', JSON.stringify(updatedItems));
      return updatedItems;
    });
  };

  const updateItem = (itemId, newAttributes) => {
    setItems(current => {
      const itemIndex = current.findIndex(i => i.id === itemId)
      const updatedItems = [...current]
      Object.assign(updatedItems[itemIndex], newAttributes, { updatedAt: new Date() })
      localStorage.setItem('stock-items', JSON.stringify(updatedItems))
      return updatedItems
    })
  }

  const getItem = (itemId) => {
    return items.find(i => i.id === itemId);
  }

  const stock = {
    items,
    addItem,
    deleteItem,
    getItem,
    updateItem
  };

  return (
    <StockContext.Provider value={stock}>
      {children}
    </StockContext.Provider>
  );
}