import { Ladder } from './components/Ladder';
import tractatus from './data/tractatus.json';
import './App.css';

function App() {
  return (
    <div className="app">
      <Ladder propositions={tractatus} />
    </div>
  );
}

export default App;
