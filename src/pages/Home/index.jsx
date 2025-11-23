import useItemsStorage from "../../hooks/useItemsStorage"
import styles from "./styles.module.css"
import { Link } from "react-router-dom"
import { useMemo } from "react";

function getCutoffDate() {
    const today = new Date();
    const tenDaysAgo = new Date(today);
    tenDaysAgo.setDate(today.getDate() - 10);
    return tenDaysAgo;
}

export default function Home() {
    const { items } = useItemsStorage()
    const cutoffDate = getCutoffDate();

    const itemsDiversity = useMemo(() => {
        const allCategories = items.map(item => item.category)
        const uniqueCategories = new Set(allCategories)
        return uniqueCategories.size
    }, [items])

    const inventory = useMemo(() => {
        return items.reduce((acc, item) => acc + (+item.quantity), 0)
    }, [items])

    const recentItems = useMemo(() => {
        return items.filter(item => {
            if (!item.createdAt) return false;
            const itemDate = new Date(item.createdAt); 
            return itemDate >= cutoffDate;
        });
    }, [items])

    const lowStockItems = useMemo(() => {
        return items.filter(item => +item.quantity <= 10);
    }, [items])

    const recentItemsCount = recentItems.length;
    const lowStockCount = lowStockItems.length; 

    return (
        <>
            <main className={styles.main}>            
                <h4>Dashboard</h4>
                <section className={styles.content}>
                    <div className={styles.div1}>
                        <p>Diversidade de itens</p>
                        <p className={styles.number}>{itemsDiversity}</p>
                    </div>
                    <div className={styles.div2}>
                        <p>Inventário total</p>
                        <p className={styles.number}>{inventory}</p>
                    </div>
                    <div className={styles.div3}>
                        <p>Itens recentes</p>
                        <p className={styles.number}>{recentItemsCount}</p>
                    </div>
                    <div className={styles.div4}>
                        <p>Itens acabando</p>
                        <p className={styles.number}>{lowStockCount}</p>
                    </div>
                    <table className={styles.table1}>
                        <thead>
                            <tr>
                                <th>Itens Recentes</th>
                                <th>Açôes</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentItems.map(item => {
                                const itemDate = new Date(item.createdAt)
                                
                                return itemDate >= cutoffDate ? (
                                    <tr className={styles.recentItem}>
                                                <td>{item.name}</td>
                                                <td>
                                                    <Link to={`/items/${item.id}`}>
                                                        <button>Ver</button>
                                                    </Link>
                                                </td>
                                            </tr>
                                ) : null
                            })}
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
                            {lowStockItems.map(item => {
                                return +item.quantity <= 10 ? (
                                    <tr className={styles.recentItem}>
                                        <td>{item.name}</td>
                                        <td>{item.quantity}</td>
                                        <td>
                                            <Link to={`/items/${item.id}`}>
                                                <button>Ver</button>
                                            </Link>
                                        </td>
                                    </tr>
                                ) : null
                            })}
                        </tbody>
                    </table>
                </section>
            </main>
        </>
    )
}