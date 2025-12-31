//  import styles from "./Button.module.css"
//  const ButtonsContainer = ({onButtonclick}) => {
//     const buttonNames=['c','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.'];
//      return (<div className={styles.buttonsContainer}>
//         {buttonNames.map((buttonName)=>(
//             <button 
//             key={index}
//             className={styles.button} onClick=
//             {onButtonclick}>
//               {buttonName}</button>
//         ))}
//       </div>
//      );
// };

// export default ButtonsContainer;

import styles from "./Button.module.css";

const ButtonsContainer = ({ onButtonClick }) => {
  const buttonNames = ['C', '1', '2', '+', '3', '4', '-', '5', '6', '*', '7', '8', '/', '=', '9', '0', '.'];

  return (
    <div className={styles.buttonsContainer}>
      {buttonNames.map((buttonName, index) => (
        <button
          key={index} // 🔑 key prop added here
          className={styles.button}
          onClick={() => onButtonClick(buttonName)} // ✅ pass buttonName to handler
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
};

export default ButtonsContainer;
