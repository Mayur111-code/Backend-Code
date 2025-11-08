/*1. What will be displayed?
const [count, setCount] = useState(0);
setCount(count + 1);

==> count 

2. Find the error:
function App() {
 if (true) {
 const [num, setNum] = useState(10);
 }
 return <h2>Number</h2>;
}
 ==> 
    3. Output?
useEffect(() => {
 console.log("Hello World");
}, []);

==> Hello World

4. What happens when button is clicked?

const inputRef = useRef();
<input ref={inputRef} />
<button onClick={() => console.log(inputRef.current.value)}>
 Show
</button>

==> show inputRef current value in console

5. Spot & correct the mistake:
useEffect(() => {
 console.log("Running...");
}, count);
==> add [count]
*/