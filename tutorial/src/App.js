// rfc for functional component its a shortcut for react functional component

// // // import React from 'react'
// // // import './App.css'
// // // import Header from './Header'
// // // import Footer from './Footer'

// // // export default function App() {
// // //   return (
// // //     // <div>App</div>
// // //     <div>
// // //       <Header/>
// // //       {/* <h1 style={{backgroundColor:'black', color:'white'}}>Innovation</h1> */}
// // //       {/* <h1 >Innovation</h1> */}
// // //       <Footer/>
      
// // //     </div>
// // //   )
// // // }


// // import React from 'react';
// // import './App.css';

// // import Header from './components/Header';
// // import MainContent from './components/MainContent';
// // import Footer from './components/Footer';

// // function App() {
// //   return (
// //     <div className="App">
// //       <Header />
// //       <MainContent />
// //       <Footer />
// //     </div>
// //   );
// // }

// // export default App;

// import Student from './Student';

// export default function App() {
//   return (
//     <div>
//       <Student name={"Gauri"} roll={10} />
//     </div>
//   );
// }


import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Student from './Student';
import { BrowserRouter, Route, Routes} from 'react-router-dom';
import Daraz from './Daraz';
import Product from './Product';
import DetailPage from './DetailPage';
import Rendering from './Rendering';
import State from './State';
import Popup from './Popup';
import UseEffect from './UseEffect';
import StudentManagement from "./StudentManagement";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<Header />} /> */}
         <Route path="/daraz" element={<Daraz />} />
        <Route path="/" element={<Product />} />
        <Route path="/home" element={<Footer />}  />
        <Route path = "/detail-page" element = {<DetailPage/>}/>
        <Route path = "/render" element = {<Rendering/>}/>
        <Route path = "/state" element = {<State/>}/>
        <Route path = "/pop" element = {<Popup/>}/>
        <Route path='/UseEffect' element = {<UseEffect/>}/>
        <Route path='/Student' element = {<StudentManagement/>}/>
        
      </Routes>
    </BrowserRouter>
  );
}
