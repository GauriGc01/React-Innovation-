// import React from 'react';

// export default function Product() {
//     // object
//     let products = [{
//         "name" : "harpic",
//         "price" : 300,
//         "description" : "This is a blue in color",
//         "image" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10"
//     },
// {
//         "name" : "harpic",
//         "price" : 300,
//         "description" : "This is a blue in color",
//         "image" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10"
//     },
//     {
//         "name" : "harpic",
//         "price" : 300,
//         "description" : "This is a blue in color",
//         "image" : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10"
//     }
// ]

//     return (
//     // <div style = {{height:' 200px', width: '200px', border: '2px solid black'} }>
//     //   <img src = {products.image}  style = {{height: '60px', width: '100px'}}/>
//     //   <h1>{products.name}</h1>
//     //   <h1>{products.price}</h1>
//     //   <h1>{products.description}</h1>
//     // </div>

//     <div style = {{display: 'flex', justifyContent: 'space-evenly', flexWrap: 'wrap'}}>
//         {products.map((product) => (
//             <div style = {{height:' 200px', width: '200px', border: '2px solid black'} }>
//                 <img src = {product.image}  style = {{height: '60%', width: '100%'}}/>
//                 <h1>{product.name}</h1>
//                 <h1>{product.price}</h1>
//                 <p>{product.description}</p>
//             </div>
//         ))}

//     </div>
//   );
// }

// // // task: open daraz and create the product card component with image, name, price, and description.
// // Use the map function to display multiple products. Minimum 10 products.
import React from "react";
import { useState } from "react";
import SelectedProduct from "./SelectedProduct";

export default function Product() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      name: "Truepower Instant Electric Water Heating Tap With Led Teamperature Display Hot And Cold",
      Price: 1787,
      oldPrice: 2000,
      discount: "-11%",
      image:
        "https://img.drz.lazcdn.com/g/kf/S1bf642b7804047c899d19aab95d5c055O.jpg_400x400q80.jpg_.webp",
    },
    {
      name: "Mamaearth Rice Dewy Bright Face Wash With Rice Water & Niacinamide (100 ml)",
      Price: 398,
      oldPrice: 456,
      discount: "-13%",
      image:
        "https://img.drz.lazcdn.com/g/kf/S07f9ff5855d544bdac9e62ab457d22ad4.jpg_400x400q80.jpg_.webp",
    },
    {
      name: "Reusable Rubber Gloves Long Rubber Latex Cleaning Gloves",
      Price: 99,
      oldPrice: 315,
      discount: "-69%",
      image:
        "https://img.drz.lazcdn.com/g/kf/S88991ccf2e4f4e6f91cffbdccca25138W.jpg_400x400q80.jpg_.webp",
    },
    {
      name: "3D Doll for men Pleasure (Complete Privacy)",
      Price: 2599,
      oldPrice: 5500,
      discount: "-53%",
      image:
        "https://img.drz.lazcdn.com/static/np/p/c52f8bb7ea0d48d4115d13efc7984d8f.jpg_400x400q80.jpg_.webp",
    },
    {
      name: "Cast Iron Khadai With Lid 25cm,27cm,30cm,32cm,36cm,38cm",
      Price: 2250,
      oldPrice: 3000,
      discount: "-25%",
      image:
        "https://img.drz.lazcdn.com/static/np/p/e398fdf120db23bbc21238047072e250.jpg_400x400q80.jpg_.webp",
    },
    {
      name: "Coffee Mug Warmer with Mug, Cup and Spoon (Auto Shut Off)",
      Price: 755,
      oldPrice: 1249,
      discount: "-40%",
      image:
        "https://img.drz.lazcdn.com/static/np/p/0735bde31b303748e8de20bea7bbbc6d.jpg_400x400q80.jpg_.webp",
    },
    {
      name: "Men's Polar Fleece Quarter-Zip Pullover Sweatshirt",
      Price: 866,
      oldPrice: 1799,
      discount: "-52%",
      image:
        "https://img.drz.lazcdn.com/g/kf/Sd19af1aec3474d69882d43ed9fb96729N.jpg_200x200q80.jpg_.webp",
    },
    {
      name: "Pei Mei Vitamin C Face Serum (30ml)",
      Price: 170,
      oldPrice: 500,
      discount: "-66%",
      image:
        "https://img.drz.lazcdn.com/static/np/p/a683113add6fcbcee58909b9f8560c21.jpg_200x200q80.jpg_.webp",
    },
    {
      name: "Coat Rack And Clothes Hanger Stand With Side Hooks And Bottom Shelves",
      Price: 1551,
      oldPrice: 2500,
      discount: "-38%",
      image:
        "https://img.drz.lazcdn.com/g/kf/Sa3e5bff9e9b1406d9b7f6b1aa1868f2d7.jpg_200x200q80.jpg_.webp",
    },
    {
      name: "Big Size Round Wall Clock - SONAM/SOLACE.",
      Price: 474,
      oldPrice: 899,
      discount: "-47%",
      image:
        "https://img.drz.lazcdn.com/static/np/p/913fe74d0e06d710fe982f67b3ae00a9.jpg_200x200q80.jpg_.webp",
    },
    {
      name: "PalPal Jaiphal Oil TM Regd. Pain Relief & Refreshing Body Massage Oil 200 ml",
      Price: 949,
      oldPrice: 1000,
      discount: "-5%",
      image:
        "https://img.drz.lazcdn.com/static/np/p/b2d04d21a2d56249c37a8abe04415b18.jpg_200x200q80.jpg_.webp",
    },
    {
      name: "Remote Control Rechargeable Offroad 1:20 Scale Car High Speed Offroad Vehicle",
      Price: 964,
      oldPrice: 2299,
      discount: "-58%",
      image:
        "https://img.drz.lazcdn.com/static/np/p/2c9189e43b4e56f9c89d397120222f79.png_200x200q80.png_.webp",
    },
  ];

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          flexWrap: "wrap",
          gap: "12px",
          padding: "16px",
          backgroundColor: "#f5f5f5",
        }}
      >
        {products.map((product) => (
          <div
            style={{
              width: "200px",
              backgroundColor: "#fff",
              padding: "8px",
            }}
          >
            <div>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: "190px", objectFit: "contain" }}
            />
            <h3
              style={{
                fontSize: "13px",
                fontWeight: "normal",
                margin: "8px 0 4px",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {product.name}
            </h3>
            <p
              style={{ color: "#f85606", fontWeight: "bold", margin: "4px 0" }}
            >
              Rs.{product.Price.toLocaleString()}
            </p>
            <p style={{ margin: 0, fontSize: "12px" }}>
              <s style={{ color: "#999" }}>
                Rs.{product.oldPrice.toLocaleString()}
              </s>{" "}
              <span
                style={{
                  backgroundColor: "#333",
                  color: "#fff",
                  padding: "1px 4px",
                  borderRadius: "2px",
                }}
              >
                {product.discount}
              </span>
            </p>
            </div>
            <button
              onClick={() => setSelectedProduct(product)}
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
