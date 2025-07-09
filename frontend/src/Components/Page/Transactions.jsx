
import React, { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast';
import { Link, NavLink, useNavigate } from 'react-router-dom'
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
import logo from '../Page/assets/img/logo.png'
import Youtube from '../../../src/iconsimg/Youtube.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/autoplay';
import { useGlobalContext } from '../Context/GlobalizedContext';




export const Transactions = () => {
const navigate=useNavigate();
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const {history,currentDate,normalizeEndDate,formatDate,username,email,totalIncome}=useGlobalContext();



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
    head: [['Sr.No','Title', 'Category','Description','Amount',"Date"]],
    body: filteredData.map((item,index) => [index+1, item.title, item.category, item.description, item.type ==='income' ?  +item.amount: -item.amount,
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
const filteredData =history ?  history.filter(item => {
  const itemDate = new Date(item.date); // Use item[1].date to access the date property
  return !isNaN(itemDate.getTime()) && itemDate >= startDatee && itemDate <= endDatee;
}  ) : [];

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
    case "others":
      return Other; // Update with actual path
    default:
      return Other;
  }
};



return (
    <>
  
    {/* Sidebar main menu */}
    
    <main className="h-100" style={{marginTop:"120px"}}>
      {/* Header */}
      <header className="header position-fixed">
        <div className="row">
          <div className="col-auto">
          <button type="button" className="btn btn-light btn-44 back-btn">
            <Link to='/homepage'>
              <i className="bi bi-arrow-left" />
             </Link> 
            </button>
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
            <Link
        to="/homepage/profile"
              target="_self"
              className="btn btn-light btn-44"
            >
              <i className="bi bi-person-circle" />
              <span className="count-indicator" />
            </Link>
          </div>
        </div>
      </header>

      <div className="main-container container">
     
 
   
       
     
        
     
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
                    
                      <br />
                      All Transactions
                    </h1>
                    <p>
                     Better for future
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
              Transactions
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
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body p-0">
                <ul className="list-group list-group-flush bg-none">

{
  history.map((item) => {
    const { _id, title, amount, date ,type,category} = item;
    const iconSrc = categoryIcon(category);
    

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
          <p > {type==='expense'? <b className='text-danger'> {-amount} </b> : <b className='text-success'> +{amount} </b>  }</p>
        </div>
      </div>
    </li>
 )
}) }
                   
                 
                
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
            <Link className="nav-link " to='/homepage'>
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
            <Link className="nav-link active" to='/homepage/transactions'>
              <span>
                <i className="nav-icon bi bi-wallet2" />
                <span className="nav-text ">Transactions</span>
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
         onClick={()=>navigate('/homepage/myincomes')}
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
               onClick={()=>navigate('/homepage/send')}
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
                onClick={()=>navigate('/homepage/received')}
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
                            onClick={()=>navigate('/homepage/myexpenses')}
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










 