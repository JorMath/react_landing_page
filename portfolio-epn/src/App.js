import './App.css';
import Header from './components/Header';
import About from './components/About';
import Profile from './components/Profile';
import Projects from './components/Projects';
import Technologies from './components/Technologies';

function App() {
  return (
    <div className="App">
      <Header />
      <Profile />
      <About />
      <Projects />
      <Technologies />
    </div>
  );
}

export default App;
