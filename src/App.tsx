import { useState, useEffect } from 'react'
import moonImg from './assets/Moon.jpg'
import './App.css'
import Card from "./Card";


function App() {
  const [count, setCount] = useState(0)

  const [show, setShow] = useState(false);
  const toggleDetails = () => {
    setShow((prev) => !prev);
  };

  const [items, setItems] = useState<string[]>(["Apple", "Banana"]);
  const [newItem, setNewItem] = useState<string>("");
  const addItem = () => {
    if (newItem.trim() === "") return; // prevent empty input
    setItems([...items, newItem]);
    setNewItem(""); // clear input after adding
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") addItem();
  };

  useEffect(() => {
    document.title = "Count: " + count;
  }, [count]);

  

  return (
    <>
    

      <h1>My First React App</h1>
      
      <p><img src={moonImg} alt="Moon Picture" width="400" height="200"/></p> 
      
        <p>Current Count {count}</p>
        <button onClick={() => setCount((count) => count + 1)}>
          +1
        </button>
        <button onClick={() => setCount(() => 0)}>
          0
        </button>
        <button onClick={() => setCount((count) => count - 1)}>
          -1
        </button>
        
        <div className='listTemplate'>
          <h2>Fruit List</h2>

          <ul className='listItem'>
            {items.map((item,index) =>(
              <li key={index}>{item}</li>
            ))}
          </ul>
          <input
          className='listInput'
          type="text"
          placeholder='Enter Fruit here'
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={handleKeyDown}
          />
          <button onClick={addItem}>add Item</button>
        </div>

        <div className='cardShow'>
          <button onClick={toggleDetails}>
            {show ? "Hide Cards" : "Show Cards"}
          </button>
        {show && (
      <div className="card-container">
      <Card title="card1" description="description here1" />
      <Card title="card2" description="description here2" />
      </div>
        )}
      </div>
      <p>Created By Jake Bealby</p>
    </>
  )
}

export default App
