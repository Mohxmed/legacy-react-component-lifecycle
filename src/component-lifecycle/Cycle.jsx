import React from "react";
import { cnslBlue, cnslGreen, cnslPurple, cnslRed } from "../styles/consoleStyles";


    export default class Cycle extends React.Component{
    constructor(props) {
        super(props);

        // Initial State
        this.state = {
            counter: 0,
            name: "Mohamed Amr",
            stage: "",
        };
        // Handle Event Methods - Update States
        this.increment = () => {
            console.log("%c[Update State] Counter",cnslBlue);
            this.setState(prev => ({
                counter: prev.counter + 1
            }));
        };
        this.decrement = ()=>{
            console.log("%c[Update State] Counter",cnslBlue);
            this.setState(prev=> ({
                counter: prev.counter - 1
            }));
        }
}   

UNSAFE_componentWillMount(){
    console.log("%ccomponentWillMount()",cnslGreen);
}

// Component Did Mount - After Initial Render
componentDidMount(){
console.log("%ccomponentDidMount()",cnslGreen);
}

// Render - DOM/JSX Elemenst to render on the document
render() {
    console.log("%cRender()", cnslPurple)
    return (
        <div>
            <h3>Hello From Component Life Cycle Understanding</h3>
            <span style={{marginBottom: "20px", display:"block"}}>{this.state.counter}</span>
            <span style={{marginBottom: "20px", display:"block"}}>{this.props.seed}</span>
            <div style={{display: "flex", gap: "4px"}}>
                <button onClick={()=> {this.increment()}}>Increment</button>
                <button onClick={()=> {this.decrement()}}>Decrement</button>
            </div>
        </div>
    );
}

// Component Did Update - After Updating State/Props
componentDidUpdate(){
    console.log("%cComponentDidUpdate()", cnslGreen)
}

// Component Will Unmount - Before Removing The Component from the DOM
componentWillUnmount(){
    console.log("%cComponentWillUnmount()", cnslRed)
}
}