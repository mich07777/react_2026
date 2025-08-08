import React, { Component } from 'react';

class App extends Component {

  constructor(props) {
    super(props);

    this.state = {
      first: 0,
      second: 100,
    };

    this.handelClick1 =this.handelClick1.bind(this);
    this.handelClick2 =this.handelClick2.bind(this);
  }

  handelClick1() {
    this.setState({ first: this.state.first + 1 })
  }

  handelClick2() {
     this.setState({ second: this.state.second + 1 })
  }

  componentDidMount(){
      console.log("data received");
      
  }

  componentDidUpdate(prevProps,prevState){
    if(prevState.first !==this.state.first){
      console.log("Firt Value Changed");
      
    }
  }

  render() {
    return (
      <div>
        <h1>First:{this.state.first}</h1>
        <h1>Second:{this.state.second}</h1>
        <button onClick={this.handelClick1}>Add First</button>
        <button onClick={this.handelClick2}>Add Second</button>
      </div>
    )
  }
}
export default App;