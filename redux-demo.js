// const redux = require('redux');
//  const INITIAL_VALUE={
//     counter: 0
//  };

//  const reducer = (store = INITIAL_VALUE, action)=>{
//     return {counter: store.counter +1};
//  }
// const store = redux.createStore(reducer);
// const Subscriber =() =>{
//     const state = store.getState();
//     console.log(state);
// }


// store.Subscribe(Subscribe);

// store.dispatch({type: 'Increment'})


// redux-demo.js

// 1. Redux লাইব্রেরি ইমপোর্ট (Node.js এ ব্যবহার করার জন্য)
const redux = require("redux");

// 2. Initial State
const INITIAL_VALUE = {
    counter: 0
};

// 3. Reducer Function
const reducer = (store = INITIAL_VALUE, action) => {
    switch(action.type) {
        case "INCREMENT":
            return {
                ...store,
                counter: store.counter + 1
            };
        case "DECREMENT":
            return {
                ...store,
                counter: store.counter - 1
            };
        default:
            return store;
    }
};

// 4. Store Creation
const store = redux.createStore(reducer);

// 5. Subscription Function
const Subscribe = () => {
    const state = store.getState();
    console.log("Updated State:", state);
};
store.subscribe(Subscribe);

// 6. Dispatching Actions
store.dispatch({type: "INCREMENT"});
store.dispatch({type: "INCREMENT"});
store.dispatch({type: "DECREMENT"});
