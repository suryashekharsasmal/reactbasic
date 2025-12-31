// import { StrictMode } from 'react'
// import {Routerprovider,  createBrowserRouter } from "react-router-dom";
// import { createRoot } from 'react-dom/client'

// import App from './App.jsx'

// const router = createBrowserRouter([{path: "/", element: <App/> }])

//   ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <Routerprovider router={router}>
    
//   </React.StrictMode>,
// )

import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import App from './App.jsx';
import CreatePost from './componant/CreatePost.jsx';
import PostList from './componant/Postlist.jsx';

const router = createBrowserRouter([
  // { path: "/", element: <App /> },
  // {path: "/", element: <App/>},
  // {path: "/create-post", element: <CreatePost/>},
  {path: "/",
    element: <App/>,
    children: [
      {
        path: "/",element: <PostList />},
       {path: "/create-post",element: <CreatePost />}, 
      ],
      },
    
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
