import React, { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast';
import { Link, NavLink, useNavigate } from 'react-router-dom'
import finance from './finance.jpg'
import { useAuth } from '../../context/auth';
import axios from 'axios';
import DatePicker from 'react-datepicker'
import jsPDF from 'jspdf';
import autoTable from "jspdf-autotable";
import { money } from '../../utils/Icons';
import Salary from '../../../src/iconsimg/Salary.png'
import Freelance from '../../../src/iconsimg/Freelance.png'
import Assessories from '../../../src/iconsimg/Assessories.png'
import Bitcoin from '../../../src/iconsimg/Bitcoin.png'
import Electronics from '../../../src/iconsimg/Electronics.png'
import Garding from '../../../src/iconsimg/Garding.png'
import Gifts from '../../../src/iconsimg/Gifts.png'
import Investment from '../../../src/iconsimg/Investment.png'
import Music from '../../../src/iconsimg/Music.png'
import Rent from '../../../src/iconsimg/Rent.png'
import Shopping from '../../../src/iconsimg/Shopping.png'
import Stocks from '../../../src/iconsimg/Stocks.png'
import Transport from '../../../src/iconsimg/Transport.png'
import Other from '../../../src/iconsimg/Other.png'
import Camera from '../../../src/iconsimg/Camera.png'
import Jeweelay from '../../../src/iconsimg/Jeweelay.png'
import Youtube from '../../../src/iconsimg/Youtube.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/autoplay';
// import { useGlobalContext } from '../../context/globalContext';
import { useGlobalContext } from '../Context/GlobalizedContext';


export const HomePage = (props) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const { username, email, history, handleLogout, currentDate, normalizeEndDate, linkRef, totalIncome, focusLink, totalExpense, formatDate } = useGlobalContext();

  useEffect(() => {
    // Check if the page has been refreshed before
    const hasRefreshed = localStorage.getItem('hasRefreshed');

    if (!hasRefreshed) {
      // Set the flag to indicate that the page has been refreshed
      localStorage.setItem('hasRefreshed', 'true');

      // Trigger a page refresh
      window.location.reload();
    }

    // Optional: Clear the flag after some condition if needed
    // localStorage.removeItem('hasRefreshed');
  }, []);
  
const navigate=useNavigate();
  // const [username, setUsername] = useState('');
  // const [email, setEmail] = useState('')
  // const navigate = useNavigate();
  // const linkRef = useRef();

  // const focusLink = () => {
  //   if (linkRef.current) {
  //     linkRef.current.focus();
  //   }
  // };

  // const [startDate, setStartDate] = useState("2024-07-15");
  // const [endDate, setEndDate] = useState("2024-08-31");
  // const [auth, setAuth] = useAuth();
  // const [totalIncome, setTotalIncome] = useState(0);
  // const [totalExpense, setTotalExpense] = useState(0);
  // const [myincomes, setMyincomes] = useState([]);
  // const [myexpenses, setMyexpenses] = useState([]);

  // const getExpenses = async () => {
  //   try {
  //     const responseDataString = localStorage.getItem("auth");
  //     // Check if responseDataString is not null
  //     if (!responseDataString) {
  //       throw new Error("No user data found in localStorage.");
  //     }
  //     // Parse the JSON string into an object
  //     const responseData = JSON.parse(responseDataString);
  //     // Ensure the user object and _id exist
  //     if (!responseData.user || !responseData.user._id) {
  //       throw new Error("User ID is missing.");
  //     }

  //     const userId = responseData.user._id;
  //     const usernam = responseData.user.username;
  //     const usermail = responseData.user.email;
  //     setEmail(usermail)
  //     setUsername(usernam);


  //     const response = await axios.get("/api/v1/auth/get-expense", {
  //       params: {
  //         userid: userId
  //       }
  //     });
  //     setMyexpenses(response.data.message);
  //     console.log(response.data.message)

  //     if (Array.isArray(response.data.message)) {
  //       const total = response.data.message.reduce((total, expense) => {
  //         return total + (expense.amount || 0);  // Ensure amount is a number
  //       }, 0);
  //       setTotalExpense(total);  // Store the total income
  //     }

  //   } catch (error) {
  //     console.log("Fetch issu during my expenses", error)
  //   }

  // }
  // useEffect(() => {
  //   getExpenses();
  // }, [])

  // useEffect(() => {
  //   // Calculate the dates when the component mounts or myexpenses changes
  //   const calculateDates = () => {
  //     const dates = history ? history.map(item => new Date(item.date)).filter(date => !isNaN(date))
  //       : [];

  //     if (dates.length === 0) {
  //       console.error("No valid dates found.");
  //       return;
  //     }

  //     // Find the minimum and maximum dates
  //     const minDate = new Date(Math.min(...dates.map(date => date.getTime())));
  //     const maxDate = new Date(Math.max(...dates.map(date => date.getTime())));

  //     // Add one day to the minimum and maximum dates
  //     minDate.setDate(minDate.getDate() + 1);
  //     maxDate.setDate(maxDate.getDate() + 1);

  //     // Format dates for display
  //     const formatDate = date => date.toISOString().split('T')[0]; // YYYY-MM-DD format

  //     // Update state
  //     setStartDate(formatDate(minDate));
  //     setEndDate(formatDate(maxDate));
  //   };

  //   calculateDates();
  // }, [myexpenses]);


  // const getIncomes = async () => {
  //   try {
  //     const responseDataString = localStorage.getItem("auth");
  //     if (!responseDataString) {
  //       throw new Error("No user data found in localStorage.");
  //     }
  //     const responseData = JSON.parse(responseDataString);
  //     if (!responseData.user || !responseData.user._id) {
  //       throw new Error("User ID is missing.");
  //     }
  //     const userId = responseData.user._id;

  //     const response = await axios.get("/api/v1/auth/get-income", {
  //       params: {
  //         userid: userId
  //       }
  //     });

  //     setMyincomes(response.data.message); // Store the income data
  //     console.log(response.data.message);

  //     // Calculate total income
  //     if (Array.isArray(response.data.message)) {
  //       const total = response.data.message.reduce((total, income) => {
  //         return total + (income.amount || 0);  // Ensure amount is a number
  //       }, 0);
  //       setTotalIncome(total);  // Store the total income
  //     }
  //   } catch (error) {
  //     console.log("Fetch issue during my incomes", error);
  //   }
  // };

  // useEffect(() => {
  //   getIncomes();
  // }, []);



  // const handleLogout = () => {
  //   setAuth({
  //     ...auth,
  //     user: null,
  //     token: "",
  //   });
  //   localStorage.removeItem("auth");
  //   toast.success("Logout Successfully");
  //   navigate('/login')
  // };







  // const formatDate = (dateString) => {
  //   const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
  //   const date = new Date(dateString);
  //   return date.toLocaleDateString('en-GB', options);
  // };


  // const date = new Date();
  // // Get day, month name, and year
  // let day = date.getDate();
  // let monthName = date.toLocaleString('default', { month: 'long' }); // Full month name
  // let year = date.getFullYear();

  // // Format the date in "day-monthName-year" format
  // let currentDate = `${day} ${monthName} ${year}`;
  // console.log(currentDate);

  // const exportfilterPdfHandler = () => {
  //   const doc = new jsPDF();
  //   // Add a title with an image to the PDF
  //   doc.setFontSize(24);
  //   doc.setTextColor('white');
  //   doc.setFillColor('red');
  //   doc.rect(0, 0, 210, 40, 'F'); // Draw a filled rectangle for the title background
  //   doc.text(`${username}`, 105, 20, { align: 'center' });


  //   // Add an image to the PDF
  //   const imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJ0oOHdd36iYUl2kXN62cpIrxLe3dXUqsPQ&s";
  //   doc.addImage(imageUrl, 'JPEG', 3, 3, 50, 30);

  //   // Move the cursor down to start the table
  //   doc.setFontSize(12);
  //   doc.setTextColor('black');
  //   doc.text(`${email}`, 90, 25);



  //   // Create table
  //   autoTable(doc, {
  //     startY: 41,
  //     head: [['Sr.No', 'Title', 'Category', 'Description', 'Amount', "Date"]],
  //     body: filteredData.map((item, index) => [index + 1, item.title, item.category, item.description, item.type === 'income' ? +item.amount : -item.amount,
  //     formatDate(item.date)])
  //     ,
  //     theme: 'grid',
  //     headStyles: { fillColor: 'orange' },
  //     bodyStyles: { fillColor: 'yellow' },
  //     margin: { top: 60 },

  //     foot: [
  //       ['Total', '', '', '', totalIncome.toFixed(2), ''] // Add total row
  //     ],
  //     footStyles: { fillColor: 'black' }, // Style the footer row

  //   });

  //   // Save the PDF
  //   doc.save('myfilterIncomedata.pdf');
  // };

  // const normalizeStartDate = (date) => {
  //   const d = new Date(date);
  //   d.setHours(0, 0, 0, 0); // Set to start of the day
  //   return d;
  // };

  // const normalizeEndDate = (date) => {
  //   const d = new Date(date);
  //   d.setHours(23, 59, 59, 999);
  //   return d;
  // }


  // // Convert start and end dates to Date objects
  // const startDatee = normalizeStartDate(startDate);
  // const endDatee = normalizeEndDate(endDate);





  // const transactionHistory = () => {
  //   // Ensure both myincomes and myexpenses are arrays
  //   const validIncomes = Array.isArray(myincomes) ? myincomes : [];
  //   const validExpenses = Array.isArray(myexpenses) ? myexpenses : [];

  //   // Combine the arrays
  //   const history = [...validIncomes, ...validExpenses];

  //   // Sort the combined history array by the createdAt date in descending order
  //   history.sort((a, b) => new Date(b.date) - new Date(a.date));

  //   return history;
  // };

  // // Call the function and log the result
  // const sortedHistory = transactionHistory();
  // console.log(sortedHistory);

  // const [...history] = transactionHistory();

  // // Filter the array based on date range
  // const filteredData = history ? history.filter(item => {
  //   const itemDate = new Date(item.date); // Use item[1].date to access the date property
  //   return !isNaN(itemDate.getTime()) && itemDate >= startDatee && itemDate <= endDatee;
  // }) : [];
  // console.log("Filtered Data:", filteredData);


  const exportfilterPdfHandler = () => {
    const doc = new jsPDF();
    // Add a title with an image to the PDF
    doc.setFontSize(24);
    doc.setTextColor('white');
    doc.setFillColor('red');
    doc.rect(0, 0, 210, 40, 'F'); // Draw a filled rectangle for the title background
    doc.text(`${username}`, 105, 20, { align: 'center' });


    // Add an image to the PDF
    const imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJ0oOHdd36iYUl2kXN62cpIrxLe3dXUqsPQ&s";
    doc.addImage(imageUrl, 'JPEG', 3, 3, 50, 30);

    // Move the cursor down to start the table
    doc.setFontSize(12);
    doc.setTextColor('black');
    doc.text(`${email}`, 90, 25);



    // Create table
    autoTable(doc, {
      startY: 41,
      head: [['Sr.No', 'Title', 'Category', 'Description', 'Amount', "Date"]],
      body: filteredData.map((item, index) => [index + 1, item.title, item.category, item.description, item.type === 'income' ? +item.amount : -item.amount,
      formatDate(item.date)])
      ,
      theme: 'grid',
      headStyles: { fillColor: 'orange' },
      bodyStyles: { fillColor: 'yellow' },
      margin: { top: 60 },

      foot: [
        ['Total', '', '', '', totalIncome.toFixed(2), ''] // Add total row
      ],
      footStyles: { fillColor: 'black' }, // Style the footer row

    });

    // Save the PDF
    doc.save('myfilterIncomedata.pdf');
  };

  const normalizeStartDate = (date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0); // Set to start of the day
    return d;
  };


  const startDatee = normalizeStartDate(startDate);
  const endDatee = normalizeEndDate(endDate);

  // // Filter the array based on date range
  const filteredData = history ? history.filter(item => {
    const itemDate = new Date(item.date); // Use item[1].date to access the date property
    return !isNaN(itemDate.getTime()) && itemDate >= startDatee && itemDate <= endDatee;
  }) : [];

  console.log("Filtered Data:", filteredData);

  const categoryIcon = (category) => {
    switch (category) {
      case "salary":
        return Salary;
      case "freelancing":
        return Freelance; // Update with actual path
      case "stocks":
        return Stocks; // Update with actual path
      case "investment":
        return Investment; // Update with actual path
      case "bitcoin":
        return Bitcoin; // Update with actual path
      case "rent":
        return Rent; // Update with actual path
      case "gifts":
        return Gifts; // Update with actual path
      case "gardening":
        return Garding; // Update with actual path
      case "shopping":
        return Shopping; // Update with actual path
      case "electronics":
        return Electronics; // Update with actual path
      case "transport":
        return Transport; // Update with actual path
      case "music":
        return Music; // Update with actual path
      case "accessories":
        return Assessories; // Update with actual path
      case "camera":
        return Camera; // Update with actual path
      case "jewelry":
        return Jeweelay; // Update with actual path
      case "youtube":
        return Youtube; // Update with actual path
        case 'others':
          return Other; // Ensure that this matches the 'others' value in your options
        default:
          return Other; 
    }
  };



  return (
    <>

      {/* Sidebar main menu */}
      <div className="sidebar-wrap  sidebar-overlay">
        {/* Add pushcontent or fullmenu instead overlay */}
        <div className="closemenu text-muted">Close Menu</div>
        <div className="sidebar ">
          {/* user information */}
          <div className="row my-3">
            <div className="col-12 profile-sidebar">
              <div className="clearfix" />
              <div className="circle small one" />
              <div className="circle small two" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 194.287 141.794"
                className="menubg"
              >
                <defs>
                  <linearGradient
                    id="linear-gradient"
                    x1="0.5"
                    x2="0.5"
                    y2={1}
                    gradientUnits="objectBoundingBox"
                  >
                    <stop offset={0} stopColor="#09b2fd" />
                    <stop offset={1} stopColor="#6b00e5" />
                  </linearGradient>
                </defs>
                <path
                  id="menubg"
                  d="M672.935,207.064c-19.639,1.079-25.462-3.121-41.258,10.881s-24.433,41.037-49.5,34.15-14.406-16.743-50.307-29.667-32.464-19.812-16.308-41.711S500.472,130.777,531.872,117s63.631,21.369,93.913,15.363,37.084-25.959,56.686-19.794,4.27,32.859,6.213,44.729,9.5,16.186,9.5,26.113S692.573,205.985,672.935,207.064Z"
                  transform="translate(-503.892 -111.404)"
                  fill="url(#linear-gradient)"
                />
              </svg>
              <div className="row mt-3">
                <div className="col-auto">

                </div>
                <div className="col px-0 align-self-center">
                  <h5 className="mb-2">{username}</h5>
                  <p className="text-muted size-12">
                    {email}
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* user emnu navigation */}
          <div className="row">
            <div className="col-12">
              <ul className="nav nav-pills">
                <li className="nav-item">
                  <Link
                    className="nav-link active"
                    aria-current="page"
                    href="index.html"
                  >
                    <div className="avatar avatar-40 icon">
                      <i className="bi bi-house-door" />
                    </div>
                    <div className="col">Dashboard</div>
                    <div className="arrow">
                      <i className="bi bi-chevron-right" />
                    </div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/homepage/received" tabIndex={-1}>
                    <div className="avatar avatar-40 icon">
                      <i className="bi bi-chat-text" />
                    </div>
                    <div className="col">Income</div>
                    <div className="arrow">
                      <i className="bi bi-chevron-right" />
                    </div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/homepage/send" tabIndex={-1}>
                    <div className="avatar avatar-40 icon">
                      <i className="bi bi-chat-text" />
                    </div>
                    <div className="col">Expense</div>
                    <div className="arrow">
                      <i className="bi bi-chevron-right" />
                    </div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/homepage/myincomes" tabIndex={-1}>
                    <div className="avatar avatar-40 icon">
                      <i className="bi bi-bell" />
                    </div>
                    <div className="col">My Incomes</div>
                    <div className="arrow">
                      <i className="bi bi-chevron-right" />
                    </div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/homepage/myexpenses" tabIndex={-1}>
                    <div className="avatar avatar-40 icon">
                      <i className="bi bi-newspaper" />
                    </div>
                    <div className="col">My Expenses</div>
                    <div className="arrow">
                      <i className="bi bi-chevron-right" />
                    </div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/homepage/profile" tabIndex={-1}>
                    <div className="avatar avatar-40 icon">
                      <i className="bi bi-palette" />
                    </div>
                    <div className="col">
                      Profile <i className="bi bi-star-fill text-warning small" />
                    </div>
                    <div className="arrow">
                      <i className="bi bi-chevron-right" />
                    </div>
                  </Link>
                </li>

                <li className="nav-item" onClick={handleLogout} >

                  <Link className="nav-link">
                    <div className="avatar avatar-40 icon ">
                      <i className="bi bi-box-arrow-right" />
                    </div>
                    <div className="col" >Logout</div>
                    <div className="arrow">
                      <i className="bi bi-chevron-right" />
                    </div>
                  </Link>

                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Sidebar main menu ends */}
      {/* Begin page */}
      <main className="h-100">
        {/* Header */}
        <header className="header position-fixed">
          <div className="row">
            <div className="col-auto" >
              <Link to="javascript:void(0)" ref={linkRef} onClick={props.setMenubtn} target="_self" className="btn btn-light btn-44 menu-btn">
                <i className="bi bi-list" onClick={focusLink}
                // onClick={()=>document.getElementById("root").setAttribute("class", "menu-open")  } 
                />
              </Link>
            </div>
            <div className="col text-center">
              <div className="logo-small">
                {/* <img src="assets/img/logo.png" alt /> */}
                <img src={finance} alt />
                <h5><span className="text-secondary fw-light">Digital</span><br />Wallet</h5>
              </div>
            </div>
            <div className="col-auto">
              <Link to="/homepage/profile" target="_self" className="btn btn-light btn-44">
                <i className="bi bi-person-circle" />
                <span className="count-indicator" />
              </Link>
            </div>
          </div>
        </header>

        {/* Header ends */}
        {/* main page content */}
        <div className="main-container container">
          {/* balance */}
          <div className="row my-4 text-center">
            <div className="col-12">
              <h1 className="fw-light mb-2" style={{ marginTop: "52px" }}> ₹  {totalIncome - totalExpense}</h1>
              <p className="text-secondary">Total Balance</p>
            </div>
          </div>
          {/* income expense*/}
          <div className="row mb-4">
            <div className="col-6">
              <div className="card">
                <div className="card-body">
                  <div className="row">
                    <div className="col-auto">
                      <div className="avatar avatar-40 p-1 shadow-sm shadow-success rounded-15">
                        <div className="icons bg-success text-white rounded-12">
                          <i className="bi bi-arrow-down-left" />
                        </div>
                      </div>
                    </div>
                    <div className="col align-self-center ps-0">
                      <p className="size-10 text-secondary mb-0">Income</p>
                      <p>{totalIncome}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-6">
              <div className="card">
                <div className="card-body">
                  <div className="row">
                    <div className="col-auto">
                      <div className="avatar avatar-40 p-1 shadow-sm shadow-danger rounded-15">
                        <div className="icons bg-danger text-white rounded-12">
                          <i className="bi bi-arrow-up-right" />
                        </div>
                      </div>
                    </div>
                    <div className="col align-self-center ps-0">
                      <p className="size-10 text-secondary mb-0">Expense</p>
                      <p>{totalExpense}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* categories list */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card bg-theme text-white">
                <div className="card-body pb-0">
                  <div className="row justify-content-between gx-0 mx-0 pb-3">
                    <div className="col-auto text-center">
                      <Link
                        to='/homepage/received'
                        className="avatar avatar-60 p-1 shadow-sm rounded-15 bg-opac mb-2"
                      >
                        <div className="icons bg-success text-white rounded-12 bg-opac">
                          <i className="bi bi-receipt-cutoff size-22" />
                        </div>
                      </Link>
                      <p className="size-10">Income</p>
                    </div>
                    <div className="col-auto text-center">
                      <Link
                        to='/homepage/send'
                        className="avatar avatar-60 p-1 shadow-sm rounded-15 bg-opac mb-2"
                      >
                        <div className="icons bg-success text-white rounded-12 bg-opac">
                          <i className="bi bi-arrow-up-right size-22" />
                        </div>
                      </Link>
                      <p className="size-10">Expense</p>
                    </div>
                    <div className="col-auto text-center">
                      <Link
                        to='/homepage/myincomes'
                        className="avatar avatar-60 p-1 shadow-sm rounded-15 bg-opac mb-2"
                      >
                        <div className="icons bg-success text-white rounded-12 bg-opac">
                          <i className="bi bi-arrow-down-left size-22" />
                        </div>
                      </Link>
                      <p className="size-10">My Incomes</p>
                    </div>
                    <div className="col-auto text-center">
                      <Link
                        to='/homepage/myexpenses'
                        className="avatar avatar-60 p-1 shadow-sm rounded-15 bg-opac mb-2"
                      >
                        <div className="icons bg-success text-white rounded-12 bg-opac">
                          <i className="bi bi-bank size-22" />
                        </div>
                      </Link>
                      <p className="size-10">My Expenses</p>
                    </div>
                  </div>

                  <button
                    className="btn btn-link mt-0 py-1 w-100 bar-more collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collpasemorelink"
                    aria-expanded="false"
                    aria-controls="collpasemorelink"
                  >
                    <span className="" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* People */}
          {/* <div className="row mb-2">
          <div className="col">
            <h6 className="title">People</h6>
          </div>
          <div className="col-auto">
            <Link href="userlist.html" className="small">
              View More
            </Link>
          </div>
        </div> */}
          {/* Companies */}
          <div className="row mb-2">
            <div className="col">
              <h6 className="title">Companies</h6>
            </div>
            {/* <div className="col-auto">
            <Link href="bills.html" className="small">
              Pay Bill
            </Link>
          </div> */}
          </div>
          <div className="row mb-2">
            <div className="col-12 px-0">
              {/* swiper categories */}
              <div className="swiper-container connectionwiper">
                <div className="swiper-wrapper">

                  <Swiper
                    modules={[Navigation, Pagination]}
                    slidesPerView={2}

                  >



                    <SwiperSlide>


                      <div className="swiper-slide">
                        <div className="tag border active">
                          <i className="bi bi-building" />
                          <span className="text-uppercase">All</span>
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>

                      <div className="swiper-slide">
                        <div className="tag border ">
                          <i className="bi bi-tv" />
                          <span className="text-uppercase">Electronics</span>
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>

                      <div className="swiper-slide">
                        <div className="tag border ">
                          <i className="bi bi-truck" />
                          <span className="text-uppercase">Transport</span>
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>

                      <div className="swiper-slide">
                        <div className="tag border ">
                          <i className="bi bi-speaker" />
                          <span className="text-uppercase">Music</span>
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>

                      <div className="swiper-slide">
                        <div className="tag border ">
                          <i className="bi bi-wallet2" />
                          <span className="text-uppercase">Accessories</span>
                        </div>
                      </div>
                    </SwiperSlide>

                    <SwiperSlide>

                      <div className="swiper-slide">
                        <div className="tag border ">
                          <i className="bi bi-camera" />
                          <span className="text-uppercase">Camera</span>
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>

                      <div className="swiper-slide">
                        <div className="tag border ">
                          <i className="bi bi-gem" />
                          <span className="text-uppercase">Jwellery</span>
                        </div>
                      </div>
                    </SwiperSlide>

                  </Swiper>
                </div>
              </div>
            </div>
          </div>

          {/* My Goals and Targets */}


          {/* Dark mode switch */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-body">
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="darkmodeswitch"
                      onClick={props.toggleMode}
                    />
                    <label
                      className="form-check-label text-muted px-2 "
                      htmlFor="darkmodeswitch"
                    >
                      Activate Dark Mode
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* offers banner */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card theme-bg overflow-hidden">
                <figure className="m-0 p-0 position-absolute top-0 start-0 w-100 h-100 coverimg right-center-img">
                  <img src="assets/img/offerbg.png" alt="" />
                </figure>
                <div className="card-body py-4">
                  <div className="row">
                    <div className="col-9 align-self-center">
                      <h1 className="mb-3">
                        <span className="fw-light">15% OFF</span>
                        <br />
                        GiftCard
                      </h1>
                      <p>
                        Thank you for spending with us, You have received Gift Card.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Transactions */}
          <div className="row mb-3">
            <div className="col">
              <h6 className="title">
                Recent Transactions
                <br />
                <small className="fw-normal text-muted">Today, {currentDate}</small>
              </h6>
            </div>
            <div className="col-auto align-self-center">

              <div>


                <button type="button" className="btn btn-primary" data-toggle="modal" data-target="#exampleModal" data-whatever="@getbootstrap">Filter by date   <i className="bi bi-calendar-range size-22"></i></button>
                <div className="modal fade" id="exampleModal" tabIndex={-1} role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
                  <div className="modal-dialog" role="document">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">New message</h5>
                        <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                          <span aria-hidden="true">×</span>
                        </button>
                      </div>
                      <div className="modal-body">
                        <form>
                          <div className="form-group">
                            <label htmlFor="recipient-name" className="col-form-label">Start Date :   </label>

                            <DatePicker
                              id='start-date'
                              placeholderText='Select Start Date'
                              selected={startDate}
                              dateFormat="dd/MM/yyyy"
                              onChange={date => setStartDate(date)}
                              customInput={<input type="text" className="form-control" style={{ width: "116px", marginLeft: "12px" }} placeholder="Start Date" />}
                            />
                          </div>
                          <div className="form-group">
                            <label htmlFor="message-text" className="col-form-label">End Date : </label>
                            <DatePicker
                              id='end-date'
                              placeholderText='Select End Date'
                              selected={endDate}
                              dateFormat="dd/MM/yyyy"
                              onChange={date => setEndDate(date)}
                              customInput={<input type="text" className="form-control" style={{ width: "116px", marginLeft: "12px" }} placeholder="End Date" />}
                            />
                          </div>
                        </form>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
                        <button type="button" onClick={exportfilterPdfHandler} className="btn btn-primary">Save </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          <div className="row mb-4">
            <div className="col-12">
              <div className="card">
                <div className="card-body p-0">
                  <ul className="list-group list-group-flush bg-none">

                    {
                      history.map((item, index) => {
                        const { _id, title, amount, date, type, category } = item;
                        const iconSrc = categoryIcon(category);

                        if (index < 10)
                          return (
                            <li key={_id} className="list-group-item">
                              <div className="row">
                                <div className="col-auto">
                                  <div className="avatar avatar-60 shadow-sm card rounded-15 p-1">
                                    {iconSrc && (
                                      <img
                                        src={iconSrc}
                                        alt={category}
                                        className="rounded-15"
                                        style={{ width: '50px', height: '50px' }}
                                      />
                                    )}
                                  </div>
                                </div>
                                <div className="col align-self-center ps-0">
                                  <p className="text-secondary size-10 mb-0">
                                    {category}
                                  </p>
                                  <p>{title}</p>
                                </div>
                                <div className="col align-self-center text-end">
                                  <p className="text-secondary text-muted size-10 mb-0">
                                    {formatDate(date)}
                                  </p>
                                  {/* <p > {type==='expense'?    ` ${-amount} ` : `${+amount}` }</p> */}
                                  <p > {type === 'expense' ? <b className='text-danger'> {-amount} </b> : <b className='text-success'> +{amount} </b>}</p>
                                </div>
                              </div>
                            </li>
                          )
                      })}



                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* Blogs */}
          <div className="row mb-3">

            <div className="col-auto align-self-center">
              <Link href="blog.html" className="small">

              </Link>
            </div>
          </div>
          <div className="row mb-4">

          </div>
        </div>
        {/* main page content ends */}
      </main>
      {/* Page ends*/}
      {/* Footer */}

      <footer className="footer">
        <div className="container">
          <ul className="nav nav-pills nav-justified">
            <li className="nav-item">
              <Link className="nav-link active" to='#'>
                <span>
                  <i className="nav-icon bi bi-house" />
                  <span className="nav-text">Home</span>
                </span>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to='/homepage/stats'>
                <span>
                  <i className="nav-icon bi bi-binoculars" />
                  <span className="nav-text">Statistics</span>
                </span>
              </Link>
            </li>
            <li className="nav-item centerbutton">
              <button
                type="button"
                className="nav-link"
                data-bs-toggle="modal"
                data-bs-target="#menumodal"
                id="centermenubtn"
              >
                <span className="theme-radial-gradient">
                  <i className="bi bi-grid size-22" />
                </span>
              </button>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to='/homepage/transactions'>
                <span>
                  <i className="nav-icon bi bi-wallet2" />
                  <span className="nav-text"> Transactions</span>
                </span>
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to='/homepage/profile'>
                <span>
                  <i className="nav-icon bi bi-person" />
                  <span className="nav-text">Profile</span>
                </span>
              </Link>
            </li>

          </ul>
        </div>
      </footer>


      {/* Menu Modal */}
      <div className="modal fade" id="menumodal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-sm modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content shadow">
            <div className="modal-body">
              <h1 className="mb-4">
                <span className="text-secondary fw-light">Quick</span>
                <br />
                Actions!
              </h1>
              <div className="text-center">

                <p className="small text-secondary mb-4">

                </p>
              </div>
              <div className="row justify-content-center mb-4">
                <div className="col-auto text-center">
                  <Link
                    onClick={() => navigate('/homepage/myincomes')}
                    className="avatar avatar-70 p-1 shadow-sm shadow-danger rounded-20 bg-opac mb-2"
                    data-bs-dismiss="modal"
                  >
                    <div className="icons text-danger">
                      <i className="bi bi-receipt-cutoff size-24" />
                    </div>
                  </Link>
                  <p className="size-10 text-secondary">My Incomes</p>
                </div>
                <div className="col-auto text-center">
                  <Link
                    onClick={() => navigate('/homepage/send')}
                    className="avatar avatar-70 p-1 shadow-sm shadow-purple rounded-20 bg-opac mb-2"
                    data-bs-dismiss="modal"
                  >
                    <div className="icons text-purple">
                      <i className="bi bi-arrow-up-right size-24" />
                    </div>
                  </Link>
                  <p className="size-10 text-secondary">Expense</p>
                </div>
                <div className="col-auto text-center">
                  <Link
                    onClick={() => navigate('/homepage/received')}
                    className="avatar avatar-70 p-1 shadow-sm shadow-success rounded-20 bg-opac mb-2"
                    data-bs-dismiss="modal"
                  >
                    <div className="icons text-success">
                      <i className="bi bi-arrow-down-left size-24" />
                    </div>
                  </Link>
                  <p className="size-10 text-secondary">Income</p>
                </div>
              </div>
              <div className="row justify-content-center mb-2">
                <div className="col-auto text-center">
                  <Link
                    onClick={() => navigate('/homepage/myexpenses')}
                    className="avatar avatar-70 p-1 shadow-sm shadow-secondary rounded-20 bg-opac mb-2"
                    data-bs-dismiss="modal"
                  >
                    <div className="icons text-secondary">
                      <i className="bi bi-bank size-24" />
                    </div>
                  </Link>
                  <p className="size-10 text-secondary">My Expenses</p>
                </div>
                <div className="col-auto text-center">
                  <a
                    href="addmoney.html"
                    className="avatar avatar-70 p-1 shadow-sm shadow-warning rounded-20 bg-opac mb-2"
                    data-bs-dismiss="modal"
                  >
                    <div className="icons text-warning">
                      <i className="bi bi-wallet2 size-24" />
                    </div>
                  </a>
                  <p className="size-10 text-secondary">Add Money</p>
                </div>
                <div className="col-auto text-center">
                  <div
                    className="avatar avatar-70 p-1 shadow-sm shadow-info rounded-20 bg-opac mb-2"
                    data-bs-dismiss="modal"
                  >
                    <div className="icons text-info">
                      <i className="bi bi-tv size-24" />
                    </div>
                  </div>
                  <p className="size-10 text-secondary">Recharge</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer ends*/}
      {/* PWA app install toast message */}
      <div className="position-fixed bottom-0 start-50 translate-middle-x  z-index-99">
        <div
          className="toast mb-3"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          id="toastinstall"
          data-bs-animation="true"
        >
          <div className="toast-header">
            <img
              src="assets/img/favicon32.png"
              className="rounded me-2"
              alt="..."
            />
            <strong className="me-auto">Install PWA App</strong>
            <small>now</small>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="toast"
              aria-label="Close"
            />
          </div>
          <div className="toast-body">
            <div className="row">
              <div className="col">
                Click "Install" to install PWA app &amp; experience indepedent.
              </div>
              <div className="col-auto align-self-center ps-0">
                <button className="btn-default btn btn-sm" id="addtohome">
                  Install
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>

  )
}
