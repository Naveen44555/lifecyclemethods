import React from "react";

// export class Unmounting extends React.Component{
//     componentDidMount(){
//         this.timer=setInterval(() => {
//         console.log("timer is running")
//     }, 1000); 
//     }
//     componentWillUnmount(){
//         console.log("unmounting phase executed")
//         console.log(this.timer)
//     }
   
//     render(){
//         return(
//         <>
//         <h1>component unmounting phase</h1>
//         </>
//     )
//     }
    
// }

export class Unmounting extends React.Component{
    componentDidMount(){
        this.timer = setInterval(()=>{
            console.log("this is compdidmount")
        },1000)
    }

    componentWillUnmount(){
        console.log("componentWillUnmount executed")
        console.log(this.timer)
    }
    render(){
        return(
            <>
            <h1>comp unmounting phase</h1>
            </>
        )
    }
}