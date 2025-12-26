import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';
import './Head.css'
const Head = (props) => {

   let { Data, setData, Index, setIndex, Editinput, setEditinput, input, setInput, Data2, setData2 } = props


   let HandleChange = (e) => {
      setInput(e.target.value)


   }
   let HandleChange2 = (e) => {
      setEditinput(e.target.value)
      // setInput(Editinput)
   }

   let HandleOk = () => {
      let res = [...Data, { title: input, isCom: false ,id: uuidv4()}]
      setData(res)
      setData2(res)
      setInput("")
   }
   let HandleUP = () => {
      let res = [...Data]
      res[Index].title = Editinput
      setData(res)
      setEditinput("")
      setIndex(null)
   }
   console.log(Data);
   

   return (
      <>
         <h1>To-Do List</h1>
         <div className="a">
            <div className="head">
               <div className="hdmain">
                  <input className="input_1" type="text" placeholder="Enter a new task" value={input} onChange={HandleChange} />
                  {input && <button className="add" onClick={HandleOk}>Add</button>}
               </div>


               {Index != null &&
                  <>
                     <h3>Edit</h3>
                     <div className="hdmain">
                        <input className="input_1" type="text" value={Editinput} onChange={HandleChange2} />
                        <button className="update" onClick={HandleUP}>Update</button>
                     </div>
                  </>
               }


            </div>
         </div>
      </>
   )
}

export default Head