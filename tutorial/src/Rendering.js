import React from 'react';

export default function Rendering() {
    const loggedIn = true;
    // function greet() {
    //     if (loggedIn === true) {
    //         return <h1>Welcome back!</h1>; 
    //     } else { 
    //         return <h1>Please sign up.</h1>;
    //     }
    // }    
    return (
        <div>
             {/* {greet()}      */}

             <h1>{loggedIn ? "Welcome !" : "Please login."}</h1>
    </div>
    );
}