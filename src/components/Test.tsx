import { useEffect, useState } from "react";

export const Test = () => {
  const [items, setItems] = useState(null);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    setItems([{id: 1, name: "Item 1"}, {id: 2, name: "Item 2"}, {id: 3, name: "Item 3"}]);
  }, []);

  useEffect(() => {
    if (!selectedItemId) {
      return;
    }

    const item = items.find(i => {
      return i.id === selectedItemId
    });

    setTimeout(() => {
      setSelectedItem(item)
    }, 2000);
  }, [selectedItemId]);

  return (
    <div>
      <h1>Details</h1>
      <p>
        {selectedItemId && !selectedItem && 'loading...'}
        {selectedItemId && selectedItem && selectedItemId !== selectedItem.id && 'loading...'}
        {selectedItem && selectedItemId === selectedItem.id && selectedItem.name}
        {!selectedItemId && !selectedItem && 'not selected'}
      </p>
      <hr/>

      <h2>List</h2>
      <ul>
        {items?.length > 0 && items.map(item => (
          <li key={item.id}>
            <span className={`link${item.id === selectedItemId ? ' active' : ''}`}
                  onClick={() => setSelectedItemId(item.id)}>
                {item.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
