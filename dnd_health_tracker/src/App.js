import './App.css';
import { Char } from './components/Char';
import { RacesEnum } from './non_jsx_scripts/classes/enums';

function App() {
  return (
    <div className="App">

      <Char race={RacesEnum.HUMAN}/>
    </div>
  );
}

export default App;
