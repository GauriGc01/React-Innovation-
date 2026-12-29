import React from 'react'

export default function SelectedProduct({ product , closePopup}) {
  return (
    // <div style={{border: "2px solid black", width:"20%"}}>
    //   {/* <h1>{product.name}</h1>
    //   <img src={product.image} style={{ height: "100px", width: "200px" }} /> */}
    //   {/* daraz product detail page*/}
    //   <h1>{product.name}</h1>
    //   <p>Price: Rs.{product.Price.toLocaleString()}</p>
    //   <p>Old Price: Rs.{product.oldPrice.toLocaleString()}</p>
    //   <p>Discount: {product.discount}</p>
    //   <img src={product.image} style={{ height: "100px", width: "200px" }} />
    //   <button onClick= {closePopup}>Close</button>
    // </div>

    <div
      onClick={closePopup}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      {/* Popup Box */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          border: "2px solid black",
          width: "350px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h1>{product.name}</h1>
        <p>Price: Rs.{product.Price.toLocaleString()}</p>
        <p>Old Price: Rs.{product.oldPrice.toLocaleString()}</p>
        <p>Discount: {product.discount}</p>
        <img
          src={product.image}
          alt={product.name}
          style={{ height: "150px", width: "200px", objectFit: "contain" }}
        />
        <br />

        <button onClick={closePopup}> Close </button>

      </div>
    </div>
  )
}
