
import { useState } from 'react'
import './App.css'
import styles from "./App.module.css"
import ButtonContainer from './components/ButtonContainer'
import Display from './components/Display'

function App() {
  
  const [calVal,setcalVal] = useState("");
  const  onButtonClick = (buttonText) =>{
    if(buttonText === 'C'){
        setcalVal("")
    }
    else if (buttonText  === '='){
       const result = eval(calVal);
       setcalVal(result);
    }
    else{
      const newDisplayValue = calVal+ buttonText;
      setcalVal(newDisplayValue)
    }
  }
  return (
    <div className={styles.calculator}>
    <Display displayval = {calVal}></Display>
     <ButtonContainer  onButtonClick ={ onButtonClick}></ButtonContainer>
      </div>
    

  )
}

export default App
