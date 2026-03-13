import React, { Component } from "react";
import "./Counter.css";

type CounterState = {
  count: number;
};

class Counter extends Component<{}, CounterState> {
  state: CounterState = {
    count: 0,
  };

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="counter">
        <p className="count">Count: {this.state.count}</p>
        <button className="btn" onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;
