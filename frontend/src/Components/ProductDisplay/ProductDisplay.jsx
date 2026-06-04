import React, { useContext, useState } from 'react'
import './ProductDisplay.css'
import star_icon from '../Assets/star_icon.png'
import star_dull_icon from '../Assets/star_dull_icon.png'
import { ShopContext } from '../../Context/ShopContext'

const ProductDisplay = (props) => {
    const {product} = props;
    const {addToCart} = useContext(ShopContext);
    const [size, setSize] = useState("");

  return (
    <div className='productdisplay'>
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img">
             <img className='productdisplay-main-img' src={product.image} alt="" />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-star">
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <p>(122)</p>
        </div>
        <div className="productdisplay-right-prices">
            <div className="productdisplay-right-price-old">${product.old_price}</div>
            <div className="productdisplay-right-price-new">${product.new_price}</div>
        </div>
        <div className="productdisplay-right-description">
            A lightweight, usually kintted, pillover shirt, colse-fitting and with a round neckline and short sleeves,
             worn as an undershirt or outershirt garment.
        </div>
        <div className="productdisplay-right-size">
            <h1>Select Size</h1>
            <div className="productdisplay-right-sizes">
                <div className={size === "S" ? "active" : ""} onClick={() => setSize("S")}>S</div>
                <div className={size === "M" ? "active" : ""} onClick={() => setSize("M")}>M</div>
                <div className={size === "L" ? "active" : ""} onClick={() => setSize("L")}>L</div>
                <div className={size === "XL" ? "active" : ""} onClick={() => setSize("XL")}>XL</div>
                <div className={size === "XXL" ? "active" : ""} onClick={() => setSize("XXL")}>XXL</div>
            </div>
        </div>
        <button onClick={()=>{
          if(!size){
            alert("Please select a size before adding to cart!");
          } else {
            addToCart(product.id, size);
          }
        }}>ADD TO CART</button>
        <p className="productdisplay-right-category">
            <span>Category :</span>Women , T-Shirt, Crop Top
        </p>
         <p className="productdisplay-right-category">
            <span>Tags :</span>Morden , Latest
        </p>
      </div>
    </div>
  )
}

export default ProductDisplay
