import { useState } from "react";

import Header from "./components/Header.jsx"
import Input from "./components/Input.jsx"
import Results from "./components/Results.jsx"

function App() {

  const[userInput, setUserInput] =  useState(
        {
            initialInvestment: 20000,
            annualInvestment: 3000,
            expectedReturn : 8,
            duration: 10
        }
    );

    const inputIsValid = userInput.duration >=1;

    function handleChange(inputIdentifier, newValue)
    {
        setUserInput( prevUserInput => {

            return{
                ...prevUserInput,
                [inputIdentifier] : +newValue
            };
        }


        );
    }
  return (
    <main>
    <Header />


    <Input userInput={userInput} onChangeInput ={handleChange}/>

    {!inputIsValid && <p className="center">This input is invalid for duration</p>}

   {inputIsValid &&<Results input={userInput}/>}  
    </main>
  )
}

export default App
