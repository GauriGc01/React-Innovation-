// // import React, { useEffect, useState } from 'react'
// // // useEffect - used to automatically execute

// // export default function UseEffect() {
// //     const [count, setCount] = useState(0);
// //     useEffect(() => {
// //         console.log("use effect");
// //     }, []) // dependency array - []
// //   return (
// //     <div>
// //         <h1>{count}</h1>
// //         <button onClick={() => setCount(count + 1)}>Increase</button>
// //     </div>
// //   )
// // }

// // // timer using useEffect
// import React, { useEffect, useState } from "react";

// export default function UseEffect() {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     const interval = setInterval(() => {
//       console.log("Count" + count);
//       // setCount(count + 1);
//       setCount(prev => prev + 1);
//     }, 1000);
//       return () => clearInterval(interval);
//   }, [count]);

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increase</button>
//     </div>
//   );
// }


// // task :Student Management
// // Dashboard : Students list load
// // Popup of specific student
// // Add functionality: Add, Edit, Dlt
// // temporary crud as no database


