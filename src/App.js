import './App.css';
// import Planet from './Planet';
import CatFact from './CatFact';
import FetchData from './FetchData';
import Excuser from './Excuser';
import TodoApp from './TodoApp';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'

function App() {
  // const [age, setAge] = useState(0);

  // const increaseAge = () => {
  //   setAge(age + 1);
  // }
  // const decreaseAge =() =>{
  //   setAge(age - 1);
  // }
  //  const zeroAge =() =>{
  //   setAge(0);
  // }
  // const planets = [
  //   { name: "Jupiter", isGasPlanet: true },
  //   { name: "Mars", isGasPlanet: false },
  //   { name: "Saturn", isGasPlanet: true },
  //   { name: "Mercury", isGasPlanet: false }
  // ];
  return (
    <div className="App">
      <Router>
        <nav className="bg-black p-4 flex gap-6 text-white justify-center">

          <Link to="/todoapp">Todo</Link>
          <Link to="/catfact">Cat Fact</Link>
          <Link to="/excuser">Excuser</Link>
          <Link to="/fetchdata">Fetch Data</Link>
        </nav>
        <Routes>

          <Route path='/todoapp' element={<TodoApp />} />
          <Route path='/catfact' element={<CatFact />} />
          <Route path='/excuser' element={<Excuser />} />
          <Route path='/fetchdata' element={<FetchData />} />
          <Route path='*' element={<h1>PAGE NOT FOUND</h1>} />
        </Routes>
      </Router>
      {/* <div><TodoApp /></div>
      <div> <CatFact /></div>
      <div><FetchData /></div>
      <div><Excuser /></div> */}

      {/* <button onClick={increaseAge}>increase</button>
      <button  onClick={decreaseAge}>decrease</button>
      <button  onClick={zeroAge}>set to zero</button>
      {age} */}


      {/* {planets.map((planet, key) => {
        return <Planet key={key}> {planet.isGasPlanet ? planet.name : null}</Planet>;

      })} */}
      {/* <Job salary={10000} position="senior" company="ltd" />
      <Job salary={10000} position="senior" company="ltd" />
      <Job salary={10000} position="senior" company="ltd" />  */}
    </div>


  );


}

// const Job = (props) => {
//   return (
//     <div>
//       <h1>{props.salary}</h1>
//       <h1>{props.position}</h1>
//       <h1>{props.company}</h1>
//     </div>)
// }




export default App;
