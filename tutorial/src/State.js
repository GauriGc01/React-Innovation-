// import React from "react";

// export default function State() {

//      let count = 1;
//      function increase(){
//       count += 1;
//       console.log(count)
//      }
//      return (
//         <div>
//            <h1>Count: {count}</h1>

//            <button onClick= {increase}>Increase</button>
//         </div>
//      );
// }

// import React from "react";
import React, { useState } from "react";

export default function State() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <input type = "text" onChange = {(e) => setName(e.target.value)} />
      <h1>Name: {name}</h1>
    </div>
  );
}
