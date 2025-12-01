
 import React from 'react'
 import addlogo from './assets/addlogo.png'
 import zologo from './assets/zologo.png'
 
 export default function N() {
   return (
     <div>
       <img src={zologo}></img>
       <span>
        <img src={addlogo}></img>
        <h4>Bhopal</h4>
       </span>
       <span>
        <label>
            <input placeholder='search'></input>
        </label>
       </span>
     </div>
     
   )
 }
 