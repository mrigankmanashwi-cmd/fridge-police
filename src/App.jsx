import { useState, useEffect } from "react";

export default function App() {
  const [items, setItems] = useState([]);

  // 🟢 Add Item
  function addItem() {
    const name = prompt("Item name?");
    const qty = Number(prompt("Quantity?"));

    if (!name || !qty) return;

    setItems(prev => [
      ...prev,
      {
        id: crypto.randomUUID(), // Scenario 3 fix (unique identity)
        name,
        totalQuantity: qty,
        availableQuantity: qty,
        allocations: []
      }
    ]);
  }

  // 🟠 Scenario 1: Prevent double allocation
  function requestItem(itemId, amount) {
    setItems(prev =>
      prev.map(item => {
        if (item.id !== itemId) return item;

        if (item.availableQuantity < amount) {
          alert("Not enough quantity available!");
          return item;
        }

        const allocation = {
          id: crypto.randomUUID(),
          user: "Roommate-B",
          amount,
          status: "approved",
          createdAt: Date.now(),
          expiresAt: Date.now() + 60000 // Scenario 2 (expiry)
        };

        return {
          ...item,
          availableQuantity: item.availableQuantity - amount,
          allocations: [...item.allocations, allocation]
        };
      })
    );
  }

  // 🟣 Scenario 2: Consume item
  function consume(itemId, allocationId) {
    setItems(prev =>
      prev.map(item => {
        if (item.id !== itemId) return item;

        return {
          ...item,
          allocations: item.allocations.map(a =>
            a.id === allocationId ? { ...a, status: "consumed" } : a
          )
        };
      })
    );
  }

  // 🔴 Scenario 4: Inventory correction
  function correctInventory(itemId) {
    const newQty = Number(prompt("Correct fridge quantity?"));

    if (isNaN(newQty)) return;

    setItems(prev =>
      prev.map(item =>
        item.id === itemId
          ? {
              ...item,
              availableQuantity: newQty
            }
          : item
      )
    );
  }

  // 🟡 Scenario 2: Auto expiry system
  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev =>
        prev.map(item => ({
          ...item,
          allocations: item.allocations.map(a => {
            if (
              a.status === "approved" &&
              Date.now() > a.expiresAt
            ) {
              return { ...a, status: "expired" };
            }
            return a;
          })
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>🧊 FridgePolice</h1>

      <button onClick={addItem} style={{ marginBottom: 20 }}>
        ➕ Add Item
      </button>

      {items.length === 0 && <p>No items in fridge</p>}

      {items.map(item => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            padding: 10,
            marginBottom: 15,
            borderRadius: 8
          }}
        >
          <h3>
            {item.name} ({item.id.slice(0, 4)})
          </h3>

          <p>
            <b>Available:</b> {item.availableQuantity} /{" "}
            {item.totalQuantity}
          </p>

          <button onClick={() => requestItem(item.id, 10)}>
            Request 10
          </button>

          <button onClick={() => correctInventory(item.id)}>
            Correct Inventory
          </button>

          <h4>Allocations</h4>

          {item.allocations.length === 0 && (
            <p>No requests yet</p>
          )}

          {item.allocations.map(a => (
            <div
              key={a.id}
              style={{
                marginTop: 5,
                padding: 5,
                background: "#f5f5f5"
              }}
            >
              <p>
                👤 {a.user} — {a.amount} units —{" "}
                <b>{a.status}</b>
              </p>

              {a.status === "approved" && (
                <button
                  onClick={() =>
                    consume(item.id, a.id)
                  }
                >
                  Consume
                </button>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}