import { createContext } from "react";

//Write syntax of a Functional Component in React
function App () {

    return(
        <h1>synatax</h1>
    )
    
}

export default App;

//. Write syntax for creating a Context and consuming it with useContext

const Context = createContext();

<Context.Provider value={"mayur"}>
<consumer/>
</Context.Provider>



//use context syntax
 const consumer = useContext(Context); 

  return(

   <h2>{consumer}</h2>

  )

  //Write syntax of a Class Component in React.

export default  class classcomponent extends React.Component {
  render() {
    return <h1> class component </h1> 
  }
}

//Write syntax of useState hook with a default value of 10.

const [value, setvalue] = useState(10);


//. Write syntax of useEffect that runs only once


useEffect(() => {
  alert("useEffect")
}, []);


//Write syntax of useRef with an initial value of null.
const inputRef = useRef(null);

//Write syntax of useReducer with reducer and initialState.


const [state, dispatch] = useReducer(reducer, initialState);
