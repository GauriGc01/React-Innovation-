// // import React from 'react'
// // import './App.css'
// // import Header from './Header'

// // export default function Header() {
// //   return (
// //     <div>Header</div>
// //   )
// // }
// // // task: create a simple website 1 page with a header, footer, and a main content area that displays text button component. Each component should be separate components imported into the main App component.

// export default function Header() {
//   return (
//     <header className="header">
//       <h2>MySite</h2>
//       <nav>
//         <a href="#home">Home</a>
//         <a href="#features">Features</a>
//         <a href="#contact">Contact</a>
//       </nav>
//     </header>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div>
      <ol>
        <li>
          {" "}
          <Link to="/home">Home</Link>{" "}
        </li>
        <li>Features</li>
        <li>Contact</li>
      </ol>
    </div>
  );
}
