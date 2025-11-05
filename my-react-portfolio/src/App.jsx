import ICON from './assets/ICON.jpg';
import Header from './Header'
import Homepage from './Homepage'
import About from './About';
import Footer from './Footer'
import Projects from './Projects';
import './index.css';
import RIVAL from './assets/RIVAL.png';
import HOTEL from './assets/HOTEL.png';




function App() {
  return (
    <>
    <div className="min-h-screen bg-gray-90 flex flex-col justify-between">
      <Header />
     <Homepage />
      <About />
     <Projects />
     <Footer />
   </div> 
   </>
  );
}

export default App;
