// import React from "react";

import React from "react";

// export class Updating extends React.Component{
//     constructor(){
//         super();
//         this.state ={
//             count : 0
//         }
//     }
//     increment =()=>{
//         this.setState({
//             count : this.state.count+1
//         })
//     }
//     componentDidUpdate(prevprops,prevstate){
//         console.log("componentDidUpdate Phase")
//         console.log("previous value" + prevstate.count)
//         console.log("updated value",this.state.count)
//     }
//     render(){
//         console.log("render method execution happening");
//         return(
//             <>
//             <h1> {this.state.count}</h1>
//             <button onClick={this.increment}>increment</button>
//             </>
//         )
//     }
// }

export class Updating extends React.Component{
    
    constructor(){
        super();
        this.state ={
            count : 0
        }
    }
    increment=()=>{
        this.setState({
            count : this.state.count+1
        })
    }
    render(){
        return(
            <>
            <h1>{this.state.count}</h1>
            <button onClick={this.increment}>increment</button>
            </>
        )
    }
}