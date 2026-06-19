import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";

function App() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);

  // ✅ Fetch foods from backend
  useEffect(() => {
    fetch("http://127.0.0.1:8000/foods")
      .then((res) => res.json())
      .then((data) => setFoods(data));
  }, []);

  // ✅ Add to cart
  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div style={{ background: "#3aa0d8", padding: "20px", minHeight: "100vh" }}>
      
      {/* ✅ Header */}
      <div style={styles.header}>
        <h1>🏨 HOTEL PRO SYSTEM</h1>
      </div>

      {/* ✅ Categories */}
      {foods.map((category, index) => (
        <div key={index} style={styles.section}>
          <h2>{category.category}</h2>

          <div style={styles.cardContainer}>
            {category.items.map((item, i) => (
              <div key={i} style={styles.card}>
                
                <img src={item.img} alt="" style={styles.image} />

                <h3>{item.name}</h3>

                <span
                  style={{
                    background: item.type === "Veg" ? "green" : "red",
                    color: "#fff",
                    padding: "3px 8px",
                    borderRadius: "5px",
                    fontSize: "12px"
                  }}
                >
                  {item.type}
                </span>

                <p>{item.description}</p>

                <div style={styles.bottom}>
                  <span>₹ {item.price}</span>
                  <button
                    style={styles.button}
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      ))}

      {/* ✅ Cart Section */}
      <div style={styles.cart}>
        <h2>🛒 Cart</h2>

        {cart.length === 0 ? (
          <p>No items added</p>
        ) : (
          cart.map((item, idx) => (
            <div key={idx}>
              {item.name} - ₹{item.price}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ✅ Styles */
const styles = {
  header: {
    background: "#eee",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    marginBottom: "20px"
  },

  section: {
    background: "#eee",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px"
  },

  cardContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },

  card: {
    background: "#ddd",
    padding: "15px",
    borderRadius: "10px",
    width: "200px"
  },

  image: {
    width: "100%",
    height: "120px",
    objectFit: "cover",
    borderRadius: "10px"
  },

  bottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  button: {
    background: "orange",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer"
  },

  cart: {
    background: "#eee",
    padding: "20px",
    borderRadius: "10px"
  }
};

/* ✅ Render */
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
