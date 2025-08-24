
// // use state
// /*
// state variable help use to track state in components and update the user interface when state changes
// */

 import React, { useState ,useEffect, useRef,useMemo,useCallback,useReducer,useLayoutEffect} from 'react'
 
// import Header from './Components/Header';
// import Profile from './Components/Profile';
// import Footer from './Components/Footer';
// import ContextProvider from './context/appContext.jsx'





//   const [car, setCar] = useState({
//     brand: "Ferrari",
//     model: "Roma",
//     year: "2023",
//     color: "Red"
//   });

//   // function to change color
//   const changeColor = () => {
//     setCar((prevCar) => {
//       return { ...prevCar, color: "Blue" }
//     })
//   }

//   return (
//     <>
//       <h2>Here is my {car.brand}</h2>
//       <h3>
//         It is {car.color} {car.model} from {car.year}
//       </h3>
//       <button onClick={changeColor}>Blue</button>
//     </>
//   )
// }

// export default App
//************************************************************************************************************** */

// const App = () => {
//   const [count,setCount]=useState(0);
//   const increaseCount=()=>{
//     setCount((prev)=>{return prev+1});
//         setCount((prev)=>{return prev+1});

//             setCount((prev)=>{return prev+1});

//   }
//   return (
//     <div>

//       <h1>Count:{count}</h1>
//       <button onClick={increaseCount}>Increment</button>
//     </div>
//   )
// }

// export default App
//*************************************************USE EFFECT */
///Use effect hook allow you to perform side effect in functional components
// 1 fetching data from  API , directly updating DOM , Timers like settimeout and set interval

// const App = () => {

//   const [count,setCount]=useState(0);
//   useEffect(()=>{

//     setTimeout(()=>{
//       setCount((prev)=>{return prev+1});
//     },2000)
//   },[])//call callback fun , dependency array
//   return (

//     <div>
//      <p>I,ve been rendered! {count} time</p>
//     </div>
//   )
// }

// export default App
/**************************************************USE REF HOOK */

// it allow us to create mutable variable , which will not rerender the component

// const App = () => {
//   const[value,setValue]=useState(0);
//   const count=useRef(0);

//   useEffect(()=>{
//     count.current=count.current+1;
//   })
//   return (
//     <>
//      <button onClick={()=>{setValue(prev=>prev-1)}}>-1</button> 
//      <br></br>
//      <h1>{value}</h1>
//      <button onClick={()=>{setValue(prev=>prev+1)}}>+1</button>
//      <h1>Render count:{count.current}</h1>
//     </>
//   )
// }

// export default App
//************ */ accesing dom element example

// const App = () => {
//   const inputElement=useRef()
//   const btnClicked=()=>{
//     console.log(inputElement.current);
//     inputElement.current.style.background="blue"
//   }
//   return (
//     <div>

//       <input type ="text" ref={inputElement}/>
//       <button  onClick={btnClicked}>Click Herer</button>
//     </div>
//   )
// }

// export default App



/************************************USE MEMO HOOK */
// it retrns memoized value.(its like a caching value so that it does'nt need to recalculated) it only runs when any of its dependencies updated , it can improve performance of application , there is one more hook to improve performance that is useCall back hook. use memo and use cllback are similar main diff is use memo  return memoizedvalue and use callback return memoized fun


// const App = () => {

//   const [number, setNumber]=useState(0)
//   const [counter, setCounter]=useState(0)
//   function cubeNum(num){
//     console.log("Calculation done !");
//     return Math.pow(num,3)
//   }

//   const result=useMemo(()=> cubeNum(number),[number]);
//   return (
//     <div>
//       <input type="number" value={number}  onChange={(e)=>{setNumber(e.target.value)}}/>
//       <h1>Cube Of the number:{result}</h1>
//       <button onClick={()=>{setCounter(counter+1)}}>Counter++</button>
//       <h1>counter:{counter}</h1>
//     </div>
//   )
// }

// export default App
/****************************************************************************************************************** */
/*************use callback hok  */
// it let you cache a fun defination between re renders . it means , when we use the use callback , it don't create  the multiple instance of the function when rerender happens. instead of  the function , it provides the cached function on rerender of the componenet 


// const App = () => {
//  const [count, setcount]=useState(0);
// const newFn=useCallback(()=>{},[])
//   return (
//      <div>
//      <Header newfn={newFn}/>
//       <h1>{count}</h1>
//       <button onClick={()=>setcount(prev=>prev+1)}>Click here </button>
      
//     </div>
//    ) }

// export default App


/*******************************************useContext Hook************************************ */
//allow you to acces data from any component with out explicity passing it down through props at every level
// import Header from "./Components/Header";
// import Profile from "./Components/Profile";
// import Footer from "./Components/Footer";
// import Contact from "./Components/Contact";   // ✅ Contact import add
// import ContextProvider from "./context/appContext";  // ✅ context import sahi

// const App = () => {
//   return (
//     <ContextProvider>
//       <div>
//         <h1>App Component</h1>
//         <Header />   {/* ✅ Header bhi use kar lo */}
//         <Profile />
//         <Contact />
//         <Footer />
//       </div>
//     </ContextProvider>
//   );
// };

// export default App;


///******************Use reducer hook */
//it is soimilar to usse state instead of providing setter fun it provides state and dispatch fun , it accept  2 arguents 1st is reducer function and 2nd is initial state  and returns the current state and dispatch method

// reducer fun specified that how the state get updated



// const App = () => {
//   const initialState = { count: 0 };

//   const reducer = (state, action) => {
//     switch (action.type) {
//       case "INCREMENT":
//         return { count: state.count + 1 };
//       case "DECREMENT":
//         return { count: state.count - 1 };
//       case "INPUT":
//         return { count: action.payload }; // ✅ set count directly from input
//       default:
//         return state;
//     }
//   };

//   const [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <div>
//       <h1>{state.count}</h1>

//       <button onClick={() => dispatch({ type: "INCREMENT" })}>Increase</button>
//       <br /><br />
//       <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrease</button>
//       <br /><br />
//       <input
//         type="number"
//         onChange={(e) =>
//           dispatch({ type: "INPUT", payload: Number(e.target.value) })
//         }
//         value={state.count} // ✅ keeps input synced with state
//       />
//     </div>
//   );
// };

// export default App;

/***********************************************************USE LAYOUT HOOK */
// work similar to useeffect  but it iss called before the User Interface gets mounted useEffect called after printing dom elements , use layout hook called before printing dom eleemnts



// const App = () => {
//   useEffect(() => {
//     console.log("Hello I'm useless (useEffect)");
//   }, []);

//   useLayoutEffect(() => {
//     console.log("Hello I'm useless from layoutEffect");
//   }, []);

//   return (
//     <div>
//       <h2>Test Message</h2>
//       <ul>
//         {Array(40).fill("").map((item, index) => (
//           <li key={index}>{Math.pow(Math.random(), 10)}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default App;

/***********************CUSTOM HOOK */
//react allow us  to create our own hook called custom hook



// App.jsx

import useCounter from "./useCounter"; // ✅ import custom hook

const App = () => {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Custom Hook Counter</h1>
      <h2>{count}</h2>

      <button onClick={increment}>Increase</button>
      <button onClick={decrement} style={{ marginLeft: "10px" }}>
        Decrease
      </button>
      <button onClick={reset} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
};

export default App;

