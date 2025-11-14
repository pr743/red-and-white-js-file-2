import { useState } from "react";
import "./counter.css";
function Counter() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [Message, setMessage] = useState("");
  const increment = () => {
    if (count < 100) {
      setCount(count + 1);
      setMessage("");
    } else {
      alert("Maximum limit reached");
      setMessage("Maximum limit reached");
    }
  };

  const decrement = () => {
    if (count > 0) {
     
      setCount(count - 1);
      setMessage("");
    } else {
      alert("Value cannot go below 0!");
      setMessage("Value cannot go below 0!");
    }
  };

  const reset = () => {
    setCount(0);
    setInputValue("");
  };

  const handleSubmit = () => {

    const val = Number(inputValue);

    if(isNaN(val) || inputValue.trim() === ""){
      setMessage("please enter a valid number!");
    }else{
       setCount(val);
       setMessage("");
    }
  };

  return (
    <>
      <div className="App">
        <h1>Counter App</h1>

        <div className="container">
          <div className="box">
            <h2>Enter a value</h2>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter number"
            />
            <button onClick={handleSubmit}>Submit</button>
          </div>

          <div className="box">
            <h2>output</h2>
            <p>value : {count}</p>
            <div className="btn-group">
              <button onClick={increment} 
              >
                Increment
              </button>
              <button onClick={decrement} 
              >
                Decrement
              </button>
              <button onClick={reset}>Reset</button>
            </div>

            {Message && <p className="message">{Message}</p>}
          </div>
        </div>
      </div>
    </>
  );
}

export default Counter;
