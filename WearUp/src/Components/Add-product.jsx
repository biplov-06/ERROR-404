import React, { useState } from 'react';
import '../add.css';
import '../App.css';


const App = () => {
  const [selectedSizes, setSelectedSizes] = useState(['S', 'M']);
  const [gender, setGender] = useState('Woman');

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  return (
    <div className="app-containerA">
    <div className="app">
      <h1>Add Product</h1>

      <div className="form-section">
        <div className="left-column">
          <div className="section">
            <h2>General Information</h2>
            <input type="text" defaultValue="Puffer Jacket With Pocket Detail" />
            <textarea defaultValue={`Cropped puffer jacket made of technical fabric. High neck and long sleeves. Flap pocket at the chest and in-seam side pockets at the hip. Inside pocket detail. Hem with elastic interior. Zip-up front.`} />
            <div className="options">
              <div>
                <p>Size</p>
                {['XS', 'S', 'M', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    className={selectedSizes.includes(size) ? 'active' : ''}
                    onClick={() => toggleSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <div>
                <p>Gender</p>
                {['Men', 'Woman', 'Unisex'].map((g) => (
                  <label key={g}>
                    <input
                      type="radio"
                      checked={gender === g}
                      onChange={() => setGender(g)}
                    />
                    {g}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="section">
            <h2>Pricing And Stock</h2>
            <input type="text" defaultValue="NRP 470.55" placeholder="Base Pricing" />
            <input type="number" defaultValue={1} placeholder="Stock" />
  
          </div>

          <div className="section">
            <h2>Category</h2>
            <input type="text" defaultValue="Jacket" placeholder="Product Category" />
            <button className="add-category">Add Category</button>
          </div>
        </div>

        <div className="right-column">
          <h2>Upload Img</h2>
          <div className="main-image" />
          <div className="thumbnail-container">
            <div className="thumbnail" />
            <div className="thumbnail" />
            <div className="thumbnail" />
            <div className="thumbnail add-thumbnail">+</div>
          </div>
          <div className="actions">
            <button className="save-draft">Save Draft</button>
            <button className="add-product">Add Product</button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default App;
