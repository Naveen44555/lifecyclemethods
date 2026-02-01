// import React from "react";

import React from "react";

// export class MountingPhase extends React.Component{

//     constructor(){
//         super();
//         this.state ={
//             message : "hello friends"
//         }
//         console.log("this is constructor method")
//     }    
    
//     componentDidMount(){
//         console.log("componentDidMount : executed")
//         setTimeout(()=>{
//             this.setState({
//                 message:"hello my darlings"
//             })
//         },2000)
    
//     }
//     render(){
//         console.log("Render : updating uI")
//     return(
//         <>
//         <h1>{this.state.message}</h1>
//         </>
//     )
//     } 
// }

export class MountingPhase extends React.Component{

    constructor(){
        super();
        this.state ={
            message :"mounting hello "
        }
    }
    render(){
        setTimeout(()=>{
             this.setState({
            message:"mounting good jkl"
        })
        },2000)
       
         return(
        <>
        <h1>{this.state.message}</h1>
        </>
    )
    }
   
}