import { useEffect, useState } from "react";
import type { DashboardItemType } from "../types/dashboard.ts";

export function Dashboard() {
  const [items, setItems] = useState(Array<DashboardItemType>);

  useEffect(() => {
    setTimeout(() => {
      setItems([{id: 3, name: "Item 3"}, {id: 4, name: 'Item 4'}]);
    }, 2000);
  }, []);

  return (
    <div className="dashboard">
      <h1>Wow! Vite + React</h1>
      <hr/>
      <h2>Items</h2>
      <ul>
        {items && items.length === 0 && <li>No items</li>}
        {items && items.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </div>
  );
}
