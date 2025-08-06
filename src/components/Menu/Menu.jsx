import React, { useState } from 'react';
import './Menu.css';
import { food_list } from '../../assets/Data';
import { menu_list } from '../../assets/Data';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Rating from '@mui/material/Rating';


const Menu = ({ onAddToCart }) => {
  const [count, setCount] = useState({});
  const [category, setCategory] = useState("All");

  const filteredItems = category === "All" ? food_list : food_list.filter
  (item => item.category === category); // filter for menu
  
  const handleAdd = (item) => { // adding items in the cart
    setCount((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));

    onAddToCart(item);
    console.log(item)
  };

  const handleRemove = (item) => { // removing items from the cart
    setCount((prev) => ({
      ...prev,
      [item.id]: prev[item.id] > 0 ? prev[item.id] - 1 : 0,
    }));
  };

  return (
    <div className="menu-container" id="menu">
      <h1 className="menu-title">Our Top Dishes</h1>
      <div className="ExploreMenu">
        <h1>Explore our Menu</h1>
        <strong>Delicious Moments, Delivered.</strong>
        <p>From comfort food to gourmet treats — we bring happiness to your plate, wherever you are.</p>
      </div>

      <div className="explore-menu-list">
        {menu_list.map((item, index) => (
          <div key={index}
            onClick={() => setCategory((prev) => prev === item.menu_name ? "All" : item.menu_name)}>

            <img className={category === item.menu_name ? "active" : ""}
              src={item.menu_image}
              alt={item.menu_name}
            />

            <p>{item.menu_name}</p>

          </div>
        ))}
        </div>
        
        <div className="menu-grid">
          {filteredItems.map((item) => (
            <div className="menu-card" key={item.id}>
            <img src={item.image} alt={item.name} className="menu-image"/>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">₹{item.price}</p>
              <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <RemoveIcon onClick={() => handleRemove(item)} style={{ cursor: 'pointer' }} />
                <p>Quantity: {count[item.id] || 0}</p>
                <AddIcon onClick={() => handleAdd(item)} style={{ cursor: 'pointer' }} />
                <Rating defaultValue={item.price % 17} />
              </span>
            </div>
          ))}
        </div>
      </div>
      );
};

export default Menu;

