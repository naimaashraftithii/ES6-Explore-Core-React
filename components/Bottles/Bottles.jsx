import React, { use, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css';




const Bottles = ({bottlesPromise}) =>{

  const[cart, setCart] = useState([]);
  

  const bottles = use(bottlesPromise);
//   console.log(bottles);

  const handleAddToCart = (bottle) =>{
    // console.log('Products will added in the cart');
    const newCart = [...cart, bottle];
    setCart(newCart);
  }

    return(
        <div>
            <h3>Bottles: {bottles.length}</h3>
            <p>Added to the Cart: {cart.length} </p>
             <div className='bottles-container'>
                  {
                bottles.map(bottle => 
                <Bottle key={bottle.id}
                handleAddToCart={handleAddToCart} 
                bottle={bottle}></Bottle> )
            }
             </div>
        </div>
    );
};

export default Bottles;
// import { use } from 'react';
// import Bottle from '../Bottle/Bottle';
// export default function Bottles({ bottlesPromise }) {
//   const bottles = use(bottlesPromise); // Suspense shows fallback until resolved
//   console.log(bottles);
//   return (
//     <div>
//       <h3>Bottles: {bottles.length}</h3>
//        {/* render them if you want: */}
//       <ul>
//         {bottles.map(b => <li key={b.id}>{b.name} — ${b.price}</li>)}
//       </ul>
      
//     </div>
//   );
// }
