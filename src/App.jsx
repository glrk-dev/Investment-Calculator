import Header from "./components/Header.jsx";
import Input from "./components/Input.jsx";
import Result from "./components/Result.jsx";

import { useState } from 'react'

const INITIAL_INPUT_VALUES = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10,
};

function App() {
  const [inputValue, setInputValue] = useState(INITIAL_INPUT_VALUES);

  function handleValueChange(inputIdentifier, newValue) {
    setInputValue((prevInputs) => {

      return { ...prevInputs, [inputIdentifier]: +newValue };
    });
  }

  return (
    <>
      <Header />
      <Input value={inputValue} onKeyPress={handleValueChange} />
      <Result value={inputValue}/>
    </>
  );
}

export default App;
