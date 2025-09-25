
import React from 'react';
import './Bottle.css'

const Bottle =({bottle , handleAddToCart}) => {
    const{image_url, name, brand, color, features, description, price}= bottle;
    console.log(bottle);
    return(
        <div className='card bottle'>
            <img src={image_url} alt="" />
            <h3>{name}</h3>
            <p>{features}</p>
            <p>{description}</p>
            <h4>{brand}</h4>
            <p>{color}</p>
            <h4>${price}</h4>

            <button onClick={()=>handleAddToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottle;
