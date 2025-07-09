import './App.css';

import { Register } from './Components/Page/Register';
import { Login } from './Components/Page/Login'
import { Routes, Route,  } from 'react-router-dom';
import { HomePage } from './Components/Page/HomePage';
import { Received } from './Components/Page/Received';
import { Send } from './Components/Page/Send';
import { Stats } from './Components/Page/Stats';

import { Myexpenses } from './Components/Page/Myexpenses';
import { Myincomes } from './Components/Page/Myincomes';
import { Landing } from './Components/Page/Landing';
import PrivateRoute from './Components/Routes/Private';
import '../src/Components/Page/assets/vendor/swiperjs-6.6.2/swiper-bundle.min.css'
import '../src/Components/Page/assets/css/style.css'
import '../src/Components/Page/assets/js/main.js'
import '../src/Components/Page/assets/js/jquery-3.3.1.min.js'
import '../src/Components/Page/assets/js/color-scheme.js'
import { Profile } from './Components/Page/Profile.jsx';

import { ThankYou } from './Components/Page/ThankYou.jsx';
import { ForgotPassword } from './Components/Page/ForgotPassword.jsx';
import { ResetPassword } from './Components/Page/ResetPassword.jsx';
import { Transactions } from './Components/Page/Transactions.jsx';

function App() {
  document.body.setAttribute("class", "body-scroll");
  function setDarkMode() {
    // Access the <html> and <body> elements
    const htmlElement = document.getElementsByTagName("html")[0];
    const bodyElement = document.getElementsByTagName("body")[0];

    // Add the 'dark-mode' class to both elements
    htmlElement.classList.add("dark-mode");
    bodyElement.classList.add("dark-mode");
  }

  function setLightMode() {
    // Access the <html> and <body> elements
    const htmlElement = document.getElementsByTagName("html")[0];
    const bodyElement = document.getElementsByTagName("body")[0];

    // Remove the 'dark-mode' class from both elements
    htmlElement.classList.remove("dark-mode");
    bodyElement.classList.remove("dark-mode");
  }

  const toggleMode = () => {
    // Check current mode and toggle
    if (document.documentElement.classList.contains("dark-mode")) {
      document.getElementById("root").setAttribute("class", '')
      setLightMode();
    } else {
      setDarkMode();
      document.getElementById("root").setAttribute("class", 'dark-mode')
    }
  };

  const setWithMenuBtn = () => {
    // Fix: Change ',' to ' ' in class name
    document.body.setAttribute("class", "body-scroll menu-open");
  }

  const setWithoutMenuBtn = () => {
    // Fix: Remove 'menu-open' class while keeping 'body-scroll'
    document.body.setAttribute("class", "body-scroll");
  }

  const setMenubtn = () => {
    const menuButtons = document.querySelectorAll(".menu-btn"); // Get all elements with the class "menu-btn"

    menuButtons.forEach(button => {
      button.addEventListener("click", (event) => {
        event.stopPropagation(); // Prevent the click event from bubbling up to the body
        setWithMenuBtn();
      });
    });

    // Add an event listener to the body to close the menu when clicking elsewhere
    document.getElementById("root").addEventListener("click", setWithoutMenuBtn);
  }

  // Assuming there is a toggle switch or checkbox for dark mode
  // const darkModeToggle = document.getElementById("dark-mode-toggle");
  // if (darkModeToggle) {
  //   darkModeToggle.addEventListener("change", toggleMode);
  // }

  // Call the function to set up event listeners
  setMenubtn();


  return (
    <>

      <Routes>

        <Route path='/' element={<Landing />} />
        {/* <Route path='received' element={<Received/>} /> */}


        <Route path="landing" element={<Landing />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        {/* <Route path="homepage" element={<HomePage />} /> */}
        {/* <Route path='/forget' element={<Forget />} /> */}
        <Route path='/thankyou' element={<ThankYou />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/reset-password/:id/:token' element={<ResetPassword />} />

        {/* For the private window */}
        <Route path="/homepage" element={<PrivateRoute />}>
          <Route path="" element={<HomePage setMenubtn={setMenubtn} toggleMode={toggleMode} />} />
          <Route path='/homepage/received' element={<Received />} />
          <Route path='/homepage/send' element={<Send />} />
          <Route path='/homepage/myexpenses' element={<Myexpenses />} />
          <Route path='/homepage/myincomes' element={<Myincomes />} />
          <Route path='/homepage/stats' element={<Stats />} />
          <Route path='/homepage/profile' element={<Profile />} />
          <Route path='/homepage/transactions' element={<Transactions />} />

        </Route>

      </Routes>

    </>
  );
}

export default App;
