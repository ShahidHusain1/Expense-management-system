import axios from 'axios'
import React, { useEffect, useState } from 'react'
import logo from '../Page/assets/img/logo.png'
import { Link } from 'react-router-dom'
import jsPDF from 'jspdf';
import autoTable from "jspdf-autotable";
import DatePicker from 'react-datepicker'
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


export const Myexpenses = () => {
  const [totalExpense,setTotalExpense]=useState(0);
const [email,setEmail]=useState('');
  const [date,setDate]=useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
const [username,setUsername]=useState('');
  const exportPdfHandler = () => {
    const doc = new jsPDF();
    // Add a title with an image to the PDF
    doc.setFontSize(24);
    doc.setTextColor('white');
    doc.setFillColor('red');
    doc.rect(0, 0, 210, 40, 'F'); // Draw a filled rectangle for the title background
    doc.text(`${username}`, 105, 20, { align: 'center' });

    // Add an image to the PDF
    const imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJ0oOHdd36iYUl2kXN62cpIrxLe3dXUqsPQ&s";
    doc.addImage(imageUrl, 'JPEG', 3, 3, 50, 30);  // Adjust the position and size as needed

    // Move the cursor down to start the table
    doc.setFontSize(12);
    doc.setTextColor('black');
    doc.text(`${email}`, 90, 25);

    // Create table
    autoTable(doc, {
      startY: 41,
      head: [['Sr.No','Title', 'Category','Description','Amount',"Date"]],
      body: sortedHistory
      ? sortedHistory.map((item,index) => [index+1,item.title, item.category, item.description,item.amount,formatDate(item.date)])
      : [],
      theme: 'grid',
      headStyles: { fillColor: 'orange' },
      bodyStyles: { fillColor: 'yellow' },
      margin: { top: 60 },
      foot: [
        ['Total', '', '', '', totalExpense.toFixed(2), ''] // Add total row
      ],
      footStyles: { fillColor: 'black' }, // Style the footer row



    });

    // Save the PDF
    doc.save('myExpenses.pdf');
  };




 




  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', options);
  };
  

  






  const [myexpenses,setMyexpenses]=useState([]);

  const getExpenses = async () => {
try {const responseDataString = localStorage.getItem("auth");   
  // Check if responseDataString is not null
  if (!responseDataString) {
      throw new Error("No user data found in localStorage.");
  }
  // Parse the JSON string into an object
  const responseData = JSON.parse(responseDataString);
  // Ensure the user object and _id exist
  if (!responseData.user || !responseData.user._id) {
      throw new Error("User ID is missing.");
  }

  const userId = responseData.user._id;
const email=responseData.user.email;
setEmail(email);
setUsername(responseData.user.username)

  
  const response = await axios.get("/api/v1/auth/get-expense",{
    params: {
      userid: userId
    }
  });
  setMyexpenses(response.data);

  if (Array.isArray(response.data.message)) {
    const total = response.data.message.reduce((total, expense) => {
      return total + (expense.amount || 0);  // Ensure amount is a number
    }, 0);
    setTotalExpense(total);  // Store the total income
  }



} catch (error) {
  console.log("Fetch issu during my expenses",error)
}

  }
  useEffect(()=>{
    getExpenses();
  },[])




  useEffect(() => {
    // Calculate the dates when the component mounts or myexpenses changes
    const calculateDates = () => {
      const dates = Array.isArray(myexpenses.message)
        ? myexpenses.message.map(item => new Date(item.date)).filter(date => !isNaN(date))
        : [];

      if (dates.length === 0) {
        console.error("No valid dates found.");
        return;
      }

      // Find the minimum and maximum dates
      const minDate = new Date(Math.min(...dates.map(date => date.getTime())));
      const maxDate = new Date(Math.max(...dates.map(date => date.getTime())));

      // Add one day to the minimum and maximum dates
      minDate.setDate(minDate.getDate() + 1);
      maxDate.setDate(maxDate.getDate() + 1);

      // Format dates for display
      const formatDate = date => date.toISOString().split('T')[0]; // YYYY-MM-DD format

      // Update state
      setStartDate(formatDate(minDate));
      setEndDate(formatDate(maxDate));
    };

    calculateDates();
  }, [myexpenses]);



  const transactionHistory = () => {
    // Flatten the array
  
    const flattenedData= Array.prototype.concat.apply([], myexpenses.message);
    // const flattenedData = myincomes.message.flat();
  
    console.log('Flattened Data:', flattenedData); // For debugging
  
    // Sort the data by date in descending order
    const sortedHistory = flattenedData.sort((a, b) => new Date(b.date) - new Date(a.date));
  
    return sortedHistory;
  };
  
  const sortedHistory = transactionHistory();
  console.log('Sorted History:', sortedHistory); 



  const normalizeStartDate = (date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0); // Set to start of the day
    return d;
  };

const normalizeEndDate=(date)=>{
const d=new Date(date);
  d.setHours(23,59,59,999);
  return d;
}


// Convert start and end dates to Date objects
const startDatee = normalizeStartDate(startDate);
const endDatee = normalizeEndDate(endDate);

// Filter the array based on date range
const filteredData = sortedHistory
? sortedHistory.filter(item => {
    const itemDate = new Date(item.date); // Use item[1].date to access the date property
    return !isNaN(itemDate.getTime()) && itemDate >= startDatee && itemDate <= endDatee;
}  ) : [];

console.log("Filtered Data:", filteredData);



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
  doc.addImage(imageUrl, 'JPEG', 3, 3, 50, 30); // Adjust the position and size as needed

  // Move the cursor down to start the table
  doc.setFontSize(12);
  doc.setTextColor('black');
  doc.text(`${email}`, 90, 25);

  // Create table
  autoTable(doc, {
    startY: 41,
    head: [['Sr.No','Title', 'Category','Description','Amount',"Date"]],
    body: filteredData.map((item,index) => [index+1, item.title, item.category, item.description,item.amount,
      formatDate(item.date)])
    ,
    theme: 'grid',
    headStyles: { fillColor: 'orange' },
    bodyStyles: { fillColor: 'yellow' },
    margin: { top: 60 },
    foot: [
      ['Total', '', '', '', totalExpense.toFixed(2), ''] // Add total row
    ],
    footStyles: { fillColor: 'black' }, // Style the footer row
  });

  // Save the PDF
  doc.save('myfilterdata.pdf');
};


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
    case "others":
      return Other; // Update with actual path
    default:
      return Other;
  }
};





    return (
        <>
       
      
        {/* loader section ends */}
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
                    <figure className="avatar avatar-80 rounded-20 p-1 bg-white shadow-sm">
                      <img src="assets/img/user1.jpg" alt="" className="rounded-18" />
                    </figure>
                  </div>
                  <div className="col px-0 align-self-center">
                    <h5 className="mb-2">John Winsels</h5>
                    <p className="text-muted size-12">
                      New York City,
                      <br />
                      United States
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
                    <a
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
                    </a>
                  </li>
                  <li className="nav-item dropdown">
                    <a
                      className="nav-link dropdown-toggle"
                      data-bs-toggle="dropdown"
                      href="#"
                      role="button"
                      aria-expanded="false"
                    >
                      <div className="avatar avatar-40 icon">
                        <i className="bi bi-cart" />
                      </div>
                      <div className="col">Shop</div>
                      <div className="arrow">
                        <i className="bi bi-chevron-down plus" />{" "}
                        <i className="bi bi-chevron-up minus" />
                      </div>
                    </a>
                    <ul className="dropdown-menu">
                      <li>
                        <a className="dropdown-item nav-link" href="shop.html">
                          <div className="avatar avatar-40  icon">
                            <i className="bi bi-shop" />
                          </div>
                          <div className="col align-self-center">Shop home</div>
                          <div className="arrow">
                            <i className="bi bi-chevron-right" />
                          </div>
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item nav-link" href="products.html">
                          <div className="avatar avatar-40 icon">
                            <i className="bi bi-box-seam" />
                          </div>
                          <div className="col align-self-center">All Products</div>
                          <div className="arrow">
                            <i className="bi bi-chevron-right" />
                          </div>
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item nav-link" href="product.html">
                          <div className="avatar avatar-40 icon">
                            <i className="bi bi-box-seam" />
                          </div>
                          <div className="col align-self-center">Product</div>
                          <div className="arrow">
                            <i className="bi bi-chevron-right" />
                          </div>
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item nav-link" href="cart.html">
                          <div className="avatar avatar-40 icon">
                            <i className="bi bi-bag" />
                          </div>
                          <div className="col align-self-center">Cart</div>
                          <div className="arrow">
                            <i className="bi bi-chevron-right" />
                          </div>
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item nav-link" href="myorders.html">
                          <div className="avatar avatar-40 icon">
                            <i className="bi bi-view-list" />
                          </div>
                          <div className="col align-self-center">My Orders</div>
                          <div className="arrow">
                            <i className="bi bi-chevron-right" />
                          </div>
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item nav-link" href="payment.html">
                          <div className="avatar avatar-40 icon">
                            <i className="bi bi-cash-stack" />
                          </div>
                          <div className="col align-self-center">Payment</div>
                          <div className="arrow">
                            <i className="bi bi-chevron-right" />
                          </div>
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item nav-link" href="invoice.html">
                          <div className="avatar avatar-40 icon">
                            <i className="bi bi-receipt" />
                          </div>
                          <div className="col align-self-center">Invoice</div>
                          <div className="arrow">
                            <i className="bi bi-chevron-right" />
                          </div>
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="chat.html" tabIndex={-1}>
                      <div className="avatar avatar-40 icon">
                        <i className="bi bi-chat-text" />
                      </div>
                      <div className="col">Messages</div>
                      <div className="arrow">
                        <i className="bi bi-chevron-right" />
                      </div>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="notifications.html" tabIndex={-1}>
                      <div className="avatar avatar-40 icon">
                        <i className="bi bi-bell" />
                      </div>
                      <div className="col">Notification</div>
                      <div className="arrow">
                        <i className="bi bi-chevron-right" />
                      </div>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="blog.html" tabIndex={-1}>
                      <div className="avatar avatar-40 icon">
                        <i className="bi bi-newspaper" />
                      </div>
                      <div className="col">Blogs</div>
                      <div className="arrow">
                        <i className="bi bi-chevron-right" />
                      </div>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="style.html" tabIndex={-1}>
                      <div className="avatar avatar-40 icon">
                        <i className="bi bi-palette" />
                      </div>
                      <div className="col">
                        Style <i className="bi bi-star-fill text-warning small" />
                      </div>
                      <div className="arrow">
                        <i className="bi bi-chevron-right" />
                      </div>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="pages.html" tabIndex={-1}>
                      <div className="avatar avatar-40 icon">
                        <i className="bi bi-file-earmark-text" />
                      </div>
                      <div className="col">
                        Pages <span className="badge bg-info fw-light">new</span>
                      </div>
                      <div className="arrow">
                        <i className="bi bi-chevron-right" />
                      </div>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="signin.html" tabIndex={-1}>
                      <div className="avatar avatar-40 icon">
                        <i className="bi bi-box-arrow-right" />
                      </div>
                      <div className="col">Logout</div>
                      <div className="arrow">
                        <i className="bi bi-chevron-right" />
                      </div>
                    </a>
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
            <div className="col-auto">
      <Link to="/homepage" target="_self" className="btn btn-light btn-44 menu-btn">
        <i className="bi bi-arrow-left"  
      
          />
      </Link>
      
    </div>
              <div className="col text-center">
                <div className="logo-small">
                  <img src={logo} alt="" />
                  <h5>
                    <span className="text-secondary fw-light">Finance</span>
                    <br />
                    Wallet
                  </h5>
                </div>
              </div>
              <div className="col-auto">
                <a
                  href="profile.html"
                  target="_self"
                  className="btn btn-light btn-44"
                >
                  <i className="bi bi-person-circle" />
                  <span className="count-indicator" />
                </a>
              </div>
            </div>
          </header>
          <br />
          <br />
          <br />
          <br />
          <br />
 
          {/* Header ends */}
          {/* main page content */}
          <div className="main-container container">
            {/* products */}
            <div className="row">
                            <div className="col position-relative align-self-center">
                                <input type="date" placeholder="Select date range" readonly="readonly" id="daterange" className="calendar-daterange"/>
                                <h6 className="mb-1">Expenses</h6>
                                <p className="small text-secondary textdate">
                                  
                                  <span id="starting-date">{formatDate(startDate)} </span> - {formatDate(endDate)}  
                                  
                                  
                                  </p>  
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
            customInput={<input type="text" className="form-control" style={{ width: "116px" , marginLeft:"12px"}} placeholder="Start Date" />}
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
            customInput={<input type="text" className="form-control" style={{ width: "116px" , marginLeft:"12px" }} placeholder="End Date" />}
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
    
    
           <div className="row mb-2">
  {sortedHistory.map((e) => 
     {
     const category=e.category;
     const iconSrc = categoryIcon(category);
  return(
    <div className="col-12 col-md-6" key={e._id}>
      <div className="card mb-3">
        <div className="card-body">
          <div className="row">
            <div className="col-auto">
              <figure className="avatar avatar-60 rounded-15 border">
              {iconSrc && (
                    <img
                      src={iconSrc}
                      alt={category}
                      className="rounded-15"
                      style={{ width: '50px', height: '50px' }}
                    />
                  )}
              </figure>
            </div>
            <div className="col align-self-center">
              <p className="mb-0">
                <small className="text-muted size-12">{e.category}</small>
              </p>
              <h5>-{e.amount}</h5>
            </div>
            <div className="col-auto align-self-center ps-0">
            {formatDate(e.date)} <i className="bi" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
  
}
  
  )}
</div>

            
<div style={{ position: 'sticky', bottom: 0, }}>
            <div className="row fw-bold bg-white mb-4">
              <div className="mb-3 col-12">
                <div className="dashed-line" />
              </div>
              <div className="col">
                <p>Total</p>
              </div>
              <div className="col-auto">-{totalExpense}</div>
            </div>
            <div className="row mb-4">
              <div className="col-12">
                <button
                onClick={exportPdfHandler}
              
                  className="btn btn-default shadow-sm btn-lg w-100 hov"
                >
                  Print
                </button>
              </div>
            </div>
            </div>

          </div>
          {/* main page content ends */}
        </main>
        {/* Page ends*/}
        {/* Required jquery and libraries */}
        {/* Customized jquery file  */}
        {/* PWA app service registration and works */}
        {/* Chart js script */}
        {/* Progress circle js script */}
        {/* swiper js script */}
        {/* page level custom script */}
        {/* Mirrored from maxartkiller.com/website/finwallapp2/HTML/myorders.html by HTTrack Website Copier/3.x [XR&CO'2014], Wed, 24 Jul 2024 14:22:46 GMT */}
      </>
      
      )
}
