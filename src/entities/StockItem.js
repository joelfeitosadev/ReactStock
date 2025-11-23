export default class StockItem {
  constructor({ name, description, quantity, price, category }) {
    this.id = crypto.randomUUID() 
    this.name = name
    this.description = description
    this.quantity = +quantity 
    this.price = +price    
    this.category = category
    this.createdAt = new Date()
    this.updatedAt = new Date()
  }
}