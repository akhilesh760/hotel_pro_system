import { useState } from "react";
 
function App() {
  const [cart, setCart] = useState([]);
 
  const addToCart = (item) => {
    const exist = cart.find((c) => c.name === item.name);
 
    if (exist) {
      setCart(
        cart.map((c) =>
          c.name === item.name ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };
 
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1>🏨 HOTEL PRO SYSTEM</h1>
      </div>
 
      <Section title="Momos & Nuggets" items={foodData1} addToCart={addToCart} />
      <Section title="Chicken Specialities" items={foodData2} addToCart={addToCart} />
      <Section title="Sides & Extras" items={foodData3} addToCart={addToCart} />
 
      {/* ✅ CART */}
      <div style={styles.cart}>
        <h2>🛒 Cart</h2>
        {cart.length === 0 ? (
          <p>No items added</p>
        ) : (
          <>
            {cart.map((item, i) => (
              <p key={i}>
                {item.name} x {item.qty} = ₹{item.price * item.qty}
              </p>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
 
/* ---------- SECTION ---------- */
function Section({ title, items, addToCart }) {
  return (
    <div style={styles.section}>
      <h2>{title}</h2>
 
      <div style={styles.grid}>
        {items.map((item, i) => (
          <Card key={i} item={item} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}
 
/* ---------- CARD ---------- */
function Card({ item, addToCart }) {
  return (
    <div style={styles.card}>
     
      {/* ✅ IMAGE FIX */}
      <img src={item.img} style={styles.image} alt={item.name} />
 
      <div style={styles.content}>
        <h3>{item.name}</h3>
 
        <span style={item.type === "Veg" ? styles.veg : styles.nonveg}>
          {item.type}
        </span>
 
        <p>{item.desc}</p>
 
        <div style={styles.bottom}>
          <span style={styles.price}>₹ {item.price}</span>
 
          {/* ✅ ORANGE BUTTON */}
          <button style={styles.button} onClick={() => addToCart(item)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
 
/* ---------- DATA (WORKING IMAGES) ---------- */
const foodData1 = [
  {
    name: "Cheese Corn Nuggets",
    price: 129,
    type: "Veg",
    desc: "Crispy nuggets filled with cheese",
    img: "https://images.unsplash.com/photo-1604908177681-3e2a4b8e6e8d?w=600",
  },
  {
    name: "Chicken Nuggets",
    price: 149,
    type: "Non-veg",
    desc: "Crispy chicken nuggets with dip",
    img: "https://images.unsplash.com/photo-1625944525533-473f1c3aa9db?w=600",
  },
  {
    name: "Veg Momos",
    price: 99,
    type: "Veg",
    desc: "Steamed veg dumplings",
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cee6b5?w=600",
  },
];
 
const foodData2 = [
  {
    name: "Chicken Wings",
    price: 99,
    type: "Non-veg",
    desc: "Spicy grilled wings",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600",
  },
  {
    name: "Crispy Chicken",
    price: 179,
    type: "Non-veg",
    desc: "Crunchy chicken pieces",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
  },
];
const foodData3 = [
  {
    name: "French Fries",
    price: 99,
    type: "Veg",
    desc: "Classic crispy fries",
    img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600",
  },
  {
    name: "Paneer Burger",
    price: 169,
    type: "Veg",
    desc: "Soft bun with paneer patty",
    img: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=600",
  },
  {
    name: "Chicken Burger",
    price: 189,
    type: "Non-veg",
    desc: "Juicy chicken burger",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
  },
];
/* ---------- STYLES ---------- */
const styles = {
  page: {
    fontFamily: "Arial",
    background: "linear-gradient(180deg, #4facfe, #00c6ff)",
    padding: 20,
  },
 
  header: {
    background: "#fff",
    padding: 20,
    textAlign: "center",
    borderRadius: 10,
    marginBottom: 20,
  },
 
  section: {
    background: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
 
  grid: {
    display: "flex",
    gap: 20,
    flexWrap: "wrap",
  },
 
  card: {
    width: 230,
    background: "#eee",
    borderRadius: 10,
    overflow: "hidden",
  },
 
  image: {
    width: "100%",
    height: 140,
    objectFit: "cover",
  },
 
  content: {
    padding: 10,
  },
 
  bottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
 
  price: {
    color: "#ff6600",
    fontWeight: "bold",
  },
 
  button: {
    background: "#ff6600",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
  },
 
  veg: {
    background: "green",
    color: "#fff",
    padding: "2px 6px",
    borderRadius: 5,
    fontSize: 12,
  },
 
  nonveg: {
    background: "red",
    color: "#fff",
    padding: "2px 6px",
    borderRadius: 5,
    fontSize: 12,
  },
 
  cart: {
    background: "#fff",
    padding: 20,
    borderRadius: 10,
  },
};
 
export default App;
 