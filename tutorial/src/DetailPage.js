// import React from 'react';
// import { useLocation } from 'react-router-dom';

// export default function DetailPage() {
//     const location = useLocation();
//     console.log(location);

//     return (
//         <div>
//         <img src={location.state.image} alt={location.state.name} style={{ height: "200px", width: "100%", objectFit: "contain" }} />
//         <h1>{location.state.name}</h1>
//         <p>{location.state.description}</p>
//         </div>
//     );
// }

import React from 'react'
import{useLocation} from 'react-router-dom'

export default function DetailPage(){
    const location = useLocation()
    console.log(location.state)
    const product = location.state
    return(
        <div>
            <img
                src={product.image}
                alt={product.name}
                style={{ height: "500px", width: "500px" }}
            />

            <h1>Product Details</h1>

            <h2>Name: {product.name}</h2>

            <h2>Price: Rs. {product.price}</h2>

            <p>Description: {product.description}</p>
        </div>

    )
}
