import { useState } from "react"

export default function useItem() {
    const [item, setItem] = useState({
        name: "",
        quantity: "",
        price: "",
        category: "",
        description: ""
    })

    return { item, setItem }
}