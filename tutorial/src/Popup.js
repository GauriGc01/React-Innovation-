// import React from 'react'
// import { useState } from "react";
// import State from './State';

// export default function Popup() {
//     let [isOpen, setIsOpen] = useState(false)

//   return (
//     <div>
//         <h1>Popup</h1>
//         <button onClick = {() => setIsOpen(!isOpen)}>ShowPopUp</button>
//         {isOpen &&
//          <State/>
//         }
//     </div>
//   )
// }

// import React, { useState } from "react";
// import SelectedProduct from "./SelectedProduct";

// export default function Popup() {
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const products = [
//     {
//       name: "harpic1",
//       price: 300,
//       description: "This is a blue in color",
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
//     },
//     {
//       name: "harpic2",
//       price: 300,
//       description: "This is a blue in color",
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
//     },
//     {
//       name: "harpic3",
//       price: 300,
//       description: "This is a blue in color",
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
//     },
//     {
//       name: "harpic4",
//       price: 300,
//       description: "This is a blue in color",
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
//     },
//   ];

//   return (
//     <>
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-evenly",
//           flexWrap: "wrap",
//           gap: "12px",
//           padding: "16px",
//         }}
//       >
//         {products.map((product) => (
//           <div
//             key={product.name}
//             style={{
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "space-between",
//               boxSizing: "border-box",
//               minHeight: "450px",
//               width: "300px",
//               padding: "12px",
//               border: "2px solid black",
//             }}
//           >
//             <div>
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 style={{
//                   height: "240px",
//                   width: "100%",
//                   objectFit: "contain",
//                 }}
//               />
//               <h1 style={{ margin: "8px 0 4px" }}>{product.name}</h1>
//               <h2 style={{ margin: "0 0 6px" }}>{product.price}</h2>
//               <p style={{ margin: "0 0 12px" }}>{product.description}</p>
//             </div>

//             <button
//               onClick={() => setSelectedProduct(product)}
//               style={{ width: "100%", padding: "8px", cursor: "pointer" }}
//             >
//               View Details
//             </button>
//           </div>
//         ))}
//       </div>

//       {selectedProduct &&
//        <SelectedProduct
//         product={selectedProduct} 
//         closePopup = {() => setSelectedProduct(null)}
        
//         />}
//     </>
//   );
// }

import React, { useState } from "react";
import SelectedProduct from "./SelectedProduct";

export default function Popup() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      name: "harpic1",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
    {
      name: "harpic2",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
    {
      name: "harpic3",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
    {
      name: "harpic4",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
  
  ];

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "stretch",
          flexWrap: "wrap",
          gap: "12px",
          padding: "10px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.name}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
              width: "250px",
              minHeight: "330px",
              border: "2px solid black",
              padding: "10px",
            }}
          >
            <div>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  height: "145px",
                  width: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
              <h1>{product.name}</h1>
              <h3>{product.price}</h3>
              <p>{product.description}</p>
            </div>

            <button
              onClick={() => setSelectedProduct(product)}
            //   style={{ padding: "6px 10px", cursor: "pointer" }}
            >
              View Detail
            </button>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <SelectedProduct
          product={selectedProduct}
          closePopup={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}



// task: implement a popup for daraz like we did today. 
// also implement if there's a popup and we touch it anywhere in the screen it should close the popup.
//  also implement a close button in the popup which will close the popup.