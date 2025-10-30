import { Outlet } from "react-router-dom"
import styles from "./styles.module.css"
import HeaderLayoutItems from "../../components/HeaderLayoutItems"

export default function LayoutItems() {
  return (
    <div className={styles.layout}> 
      <HeaderLayoutItems />
      <section className={styles.content}>
        <Outlet />
      </section>
    </div>
  )
}