export default function FormAddItem() {
    return(
        <>
            <form action="">
                <label htmlFor="name">Nome</label>
                <input type="text" name="name" id="name"/>

                <label htmlFor="quantity">Quantidade</label>
                <input type="number" name="quantity" id="quantity" />

                <label htmlFor="price">Preço</label>
                <input type="number" name="price" id="price"/>

                <label htmlFor="category">Categoria</label>
                <input type="checkbox" name="category" id="category"/>

                <label htmlFor="description">Descrição</label>
                <input type="text-area" name="description" id="description" />

                <button type="submit">Salvar</button>
            </form>
        </>
    )
}