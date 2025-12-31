// import './App.css';
// import "bootstrap/dist/css/bootstrap.min.css";
// import Header from './componant/Header';
// import DisplayContrner from './componant/DisplayConter';
// import DisplayConter from './componant/DisplayConter';
// import Controls from './componant/Controls';
// import Container from './componant/Container';

// function App() {
//   return (
//     <center className="px-4 py-5 my-5 text-center">
//       {/* <img
//         className="d-block mx-auto mb-4"
//         src="/docs/5.3/assets/brand/bootstrap-logo.svg"
//         alt=""
//         width="72"
//         height="57"
//       /> */}
//       <Container>
//     <Header></Header>
//       <div className="col-lg-6 mx-auto">
//         <DisplayConter></DisplayConter>
//         <Controls></Controls>
//       </div>
//       </Container>
//     </center>
//   );
// }

// export default App;


import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./componant/Header";
import DisplayConter from "./componant/DisplayConter";
import Controls from "./componant/Controls";
import Container from "./componant/Container";

function App() {
  return (
    <center className="px-4 py-5 my-5 text-center">
      <Container />
      <Header />
      <div className="col-lg-6 mx-auto">
        <DisplayConter />
        <Controls />
      </div>
    </center>
  );
}

export default App;


