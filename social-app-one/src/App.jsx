



// import "bootstrap/dist/css/bootstrap.min.css";
// import Header from "./componant/Header";
// import Footer from "./componant/Footer";
// import Sidebar from "./componant/sidebar";
// import "./App.css";
// import CreatePost from "./componant/CreatePost";
// import PostList from "./componant/PostList"

// import { useState } from "react";
// import {PostListProvider} from "./store/post-list-store";

// function App() {
//   const [selectedTab, setSelectedTab] = useState("Home");

//   return (
//     <PostListProvider>
//       <div className="app-container d-flex">
//         <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
//         <div className="content w-100">
//           <Header />
//           {selectedTab === "Home" ? <PostList /> : <CreatePost />}
//           <Footer />
//         </div>
//       </div>
//     </PostListProvider>
//   );
// }

// export default App;
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "./App.css";

// // import Header from "./componant/Header";
// // import Footer from "./componant/Footer";
// // import Sidebar from "./componant/Sidebar";
// // import CreatePost from "./componant/CreatePost";
// // import PostList from "./componant/PostList";

// // import { useState } from "react";
// // import { PostListProvider } from "./store/post-list-store"; // ✅ named import

// // function App() {
// //   const [selectedTab, setSelectedTab] = useState("Home");

// //   return (
// //     <PostListProvider>
// //       <div className="app-container d-flex">
// //         <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
// //         <div className="content w-100">
// //           <Header />
// //           {selectedTab === "Home" ? <PostList /> : <CreatePost />}
// //           <Footer />
// //         </div>
// //       </div>
// //     </PostListProvider>
// //   );
// // }

// // export default App;


import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./componant/Header";
import Footer from "./componant/Footer";
import Sidebar from "./componant/sidebar";
import "./App.css";
import CreatePost from "./componant/CreatePost";
import PostList from "./componant/PostList";

import { useState, useEffect } from "react";
import { PostListProvider } from "./store/post-list-store";
import { Outlet } from "react-router-dom";

// New Loading Spinner Component
const LoadingSpinner = () => (
  <div className="d-flex justify-content-center align-items-center w-100 h-100" style={{ minHeight: '100vh' }}>
    <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
    <span className="ms-2">Loading Posts...</span>
  </div>
);

function App() {
  const [selectedTab, setSelectedTab] = useState("Home");
  // ✅ Add state for loading
  const [loading, setLoading] = useState(true);

  // ✅ Simulate data loading
  useEffect(() => {
    // Simulate a network request delay of 1 second
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); 

    return () => clearTimeout(timer); // Cleanup
  }, []);

  return (
    <PostListProvider>
      {loading ? (
        // ✅ Show spinner while loading is true
        <LoadingSpinner />
      ) : (
        // ✅ Show main content after loading
        <div className="app-container d-flex">
          <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
          <div className="content w-100">
            <Header />
            <Outlet/>
            {selectedTab === "Home" ? <PostList /> : <CreatePost />}
            <Footer />
          </div>
        </div>
      )}
    </PostListProvider>
  );
}

export default App;