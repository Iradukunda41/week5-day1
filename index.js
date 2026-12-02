// Week 5 · Day 1 

const products = [
  { id: 1, name: "Avocado",      category: "fruit",     price: 200,  stock: 120, rating: 4.6 },
  { id: 2, name: "Mango",        category: "fruit",     price: 300,  stock: 0,   rating: 4.8 },
  { id: 3, name: "Irish potato", category: "vegetable", price: 600,  stock: 300, rating: 4.1 },
  { id: 4, name: "Beans",        category: "grain",     price: 1200, stock: 80,  rating: 4.4 },
  { id: 5, name: "Tomato",       category: "vegetable", price: 800,  stock: 45,  rating: 3.9 },
  { id: 6, name: "Banana",       category: "fruit",     price: 150,  stock: 200, rating: 4.2 },
  { id: 7, name: "Rice",         category: "grain",     price: 1500, stock: 0,   rating: 4.0 },
  { id: 8, name: "Cabbage",      category: "vegetable", price: 400,  stock: 60,  rating: 3.7 },
]

// 1. Print every product name (forEach — side effect, no new array)
console.log("1. Product names:")
products.forEach((p, i) => {
  console.log(`   ${i + 1}. ${p.name}`)
})

// 2. Names in UPPERCASE (map — transform every item)
const upperNames = products.map(p => p.name.toUpperCase())
console.log("2. Uppercase names:", upperNames)

// 3. All fruits (filter — keep matches)
const fruits = products.filter(p => p.category === "fruit")
console.log("3. Fruits:", fruits.map(p => p.name))

// 4. Out of stock products
const outOfStock = products.filter(p => p.stock === 0)
console.log("4. Out of stock:", outOfStock.map(p => p.name)) 

// 5. Product with id 5 (find — returns the object, or undefined)
const product5 = products.find(p => p.id === 5)
console.log("5. Product id 5:", product5) 

// 6. Index of "Beans" (findIndex — returns index, or -1)
const beansIndex = products.findIndex(p => p.name === "Beans")
console.log("6. Index of Beans:", beansIndex) 

// 7. Any product priced over 1,400 RWF? (some)
const anyExpensive = products.some(p => p.price > 1400)
console.log("7. Any price > 1,400 RWF?", anyExpensive) 

// 8. Do all products have a rating above 3.5? (every)
const allGoodRatings = products.every(p => p.rating > 3.5)
console.log("8. All ratings > 3.5?", allGoodRatings) 

// 9. Total stock (reduce — always give the starting value 0)
const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
console.log("9. Total stock:", totalStock) 

// 10. Total value of stock (price × stock, summed)
const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)
console.log("10. Total stock value:", totalValue, "RWF") 

// 11. Average rating, rounded to 2 decimals
const avgRating =
  products.reduce((sum, p) => sum + p.rating, 0) / products.length
console.log("11. Average rating:", avgRating.toFixed(2)) 
// If you want a number instead: Number(avgRating.toFixed(2))

// 12. Sorted by price, cheapest first — WITHOUT mutating products
const byPrice = products.toSorted((a, b) => a.price - b.price)
console.log("12. Cheapest first:", byPrice.map(p => `${p.name} (${p.price})`))
console.log("    Original first item still:", products[0].name) 

// 13. Count of products per category (reduce into an object)
const countByCategory = products.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] ?? 0) + 1
  return acc
}, {})
console.log("13. Count by category:", countByCategory)
// { fruit: 3, vegetable: 3, grain: 2 }

// 13b. Same idea with Object.groupBy (returns arrays of products, not counts)
const grouped = Object.groupBy(products, p => p.category)
console.log("13b. groupBy:", grouped)
const countsFromGroupBy = Object.fromEntries(
  Object.entries(grouped).map(([category, items]) => [category, items.length])
)
console.log("13b. Counts from groupBy:", countsFromGroupBy)

// 14. In-stock vegetables, sorted A→Z, as a comma-separated string (chain!)
const veggieString = products
  .filter(p => p.category === "vegetable")
  .filter(p => p.stock > 0)
  .map(p => p.name)
  .toSorted((a, b) => a.localeCompare(b))
  .join(", ")
console.log("14. In-stock vegetables:", veggieString) 

// 15. 10% discount on every price, rounded — original unchanged
const discounted = products.map(p => ({
  ...p,
  price: Math.round(p.price * 0.9),
}))
console.log("15. Discounted prices:", discounted.map(p => `${p.name}: ${p.price}`))
console.log("    Original products[0].price:", products[0].price) 

// Challenge: searchProducts(query) — case-insensitive name search
function searchProducts(query) {
  const q = query.toLowerCase()
  return products.filter(p => p.name.toLowerCase().includes(q))
}
console.log("Challenge: searchProducts('a') ->", searchProducts("a").map(p => p.name))
console.log("Challenge: searchProducts('RICE') ->", searchProducts("RICE").map(p => p.name))