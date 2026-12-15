
import Navbar from '../components/Landing/NAvbar.jsx';
import Services from '../components/Landing/Services.jsx';
import About from '../components/Landing/About.jsx';
import Theme from '../components/Landing/Theme.jsx';
import Footer from '../components/Landing/Footer.jsx';

function Landing() {
  return (
   <>
   <Navbar/>
    <About />
    <Services />
    <Theme />
    <Footer />
   </>
  );
}

export default Landing;