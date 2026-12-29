import React from "react";
import { Link } from "react-router-dom";

export default function Product() {
  let products = [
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
    {
      name: "harpic5",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
    {
      name: "harpic6",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
    {
      name: "harpic7",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
    {
      name: "harpic8",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
    {
      name: "harpic9",
      price: 300,
      description: "This is a blue in color",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWExcDrMr3KkDJZwE3v3p5j8kR53nUUqFdk6UtdQB9cw&s=10",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-evenly",
        flexWrap: "wrap",
        gap: "12px",
        padding: "16px",
      }}
    >
      {products.map((product) => (
        <Link
          key={product.name}
          to="/detail-page"
          state={product}
          style={{
            width: "200px",
            minHeight: "250px",
            border: "2px solid black",
            padding: "8px",
            textDecoration: "none",
            color: "inherit",
            display: "block",
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              height: "120px",
              width: "100%",
              objectFit: "contain",
            }}
          />

          <h3 style={{ margin: "8px 0 4px", fontSize: "16px" }}>
            {product.name}
          </h3>

          <p style={{ margin: "4px 0", fontWeight: "bold" }}>
            Rs. {product.price.toLocaleString()}
          </p>

          <p style={{ margin: 0, fontSize: "13px" }}>{product.description}</p>

          <p
            style={{
              color: "purple",
              textDecoration: "underline",
              marginTop: "12px",
              cursor: "pointer",
            }}
          >
            View Detail
          </p>
        </Link>
      ))}
    </div>
  );
}

// import React from "react";

// export default function Popup() {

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
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "stretch",
//           flexWrap: "wrap",
//           gap: "12px",
//           padding: "10px",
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
//               width: "250px",
//               minHeight: "330px",
//               border: "2px solid black",
//               padding: "10px",
//             }}
//           >
//             <div>
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 style={{
//                   height: "145px",
//                   width: "100%",
//                   objectFit: "contain",
//                   display: "block",
//                 }}
//               />
//               <h1>{product.name}</h1>
//               <h3>{product.price}</h3>
//               <p>{product.description}</p>
//             </div>


//           </div>
//         ))}
//       </div>

    

//   );
// }
