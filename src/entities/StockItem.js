export default class StockItem {
  constructor({ name, description, quantity, price, category }) {
    this.id = crypto.randomUUID() // Gera o ID aqui
    this.name = name
    this.description = description
    this.quantity = +quantity // Garante que é número
    this.price = +price     // Garante que é número
    this.category = category
    this.createdAt = new Date()
    this.updatedAt = new Date()
  }
}