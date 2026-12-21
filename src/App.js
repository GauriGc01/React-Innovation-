// import React from 'react'
// import './App.css'
// import Header from './Header'
// import Footer from './Footer'

// export default function App() {
//   return (
//     // <div>App</div>
//     <div>
//       <Header/>
//       {/* <h1 style={{backgroundColor:'black', color:'white'}}>Innovation</h1> */}
//       {/* <h1 >Innovation</h1> */}
//       <Footer/>
      
//     </div>
//   )
// }


import React from 'react';
import './App.css';

import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

export default App;