import "./App.css";
import ClockHandling from "./components/ClockHandling";
import ClockSlogan from "./components/ClockSlogan";
import CurrentTime from "./components/CurrentTime";

function App() {
  return (
    <center>
      <ClockHandling />
      <ClockSlogan />
      <CurrentTime />
    </center>
  );
}

export default App; 
