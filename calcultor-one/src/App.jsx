import Display from "./components/Display";
import styles from "./App.module.css";
import ButtonsContainer from "./components/ButtonConttainer";
import { useState } from "react";

function App() {
  let [calval, setcalval]=useState("");
  const onButtonClick = (buttonText) => {
    if(buttonText === 'C') {
      setcalval("");
     } else if(buttonText === '='){
       const result = eval(calval);
       setcalval(result);
      }
      else{
        const newDisplayvalue = calval+buttonText;
        setcalval(newDisplayvalue);
      }
    
  }


  return (<div className={styles.calculator}>
    <Display displayValue={calval}></Display>
   
    <ButtonsContainer
    onButtonClick={onButtonClick}></ButtonsContainer>
  </div>
  );
}

export default App;
