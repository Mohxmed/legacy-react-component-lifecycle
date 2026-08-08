import React from "react"
import Cycle from "./component-lifecycle/Cycle"
import { cnslBlue } from "./styles/consoleStyles";

class App extends React.Component{
  constructor(){
    super();

    this.state = {
      showComponent: true,
      seed: 25,
    };

    this.toggleView = ()=>{
      this.setState((prevState)=>({
        showComponent: !prevState.showComponent
      }))
    }

    this.generateSeed = ()=>{
      console.log("%c[Update State] Seed",cnslBlue);
      this.setState(({
          seed: Math.floor(Math.random() * 25 ),
      }))
    }

  }
  render(){
    return <div>
      <button onClick={()=> {this.generateSeed()}}>Generate Seed</button>
      <button onClick={()=> this.toggleView()}>Toggle View</button>
      {this.state.showComponent && <Cycle seed={this.state.seed} />}
    </div>
  }
}


export default App
