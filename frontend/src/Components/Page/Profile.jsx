  import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/auth';
import toast from 'react-hot-toast';
import logo from '../Page/assets/img/logo.png'
import { Link, useNavigate } from 'react-router-dom';



  
  export const Profile = ()=>{
    const navigate=useNavigate();
    const [auth,setAuth]=useAuth();
const [username,setUsername]=useState('');
const [email,setEmail]=useState('');

const [address,setAddress]=useState('');
const [phone,setPhone]=useState('');


const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const { data } = await axios.put('/api/v1/auth/update-profile', {
      username,
      email,
      address,
      phone,
    });

    if (data?.error) {
      toast.error(data?.error);
    } else {
      setAuth({ ...auth, user: data?.updateUser });
      const ls = localStorage.getItem('auth');
      if (ls) {
        const parsedLs = JSON.parse(ls);
        parsedLs.user = data.updateUser;
        localStorage.setItem('auth', JSON.stringify(parsedLs));
      }
      toast.success('Profile updated successfully');
      console.log('Your data updated successfully');
    }
  } catch (error) {
    toast.error('Something went wrong');
    console.log('This code contains an error:', error);
  }
};

useEffect(() => {
  if (auth?.user) {
    const { email, username, phone, address } = auth.user;
    setUsername(username);
    setEmail(email);
    setPhone(phone);
    setAddress(address);
  }
}, [auth?.user]);

useEffect(()=>{
  const {email,username,phone,address}=auth?.user;
setUsername(username);
setEmail(email);
setPhone(phone);
setAddress(address);

},[auth?.user])

    return (
      <div>
      
        <main className="h-100" style={{minHeight:"450px"}}>
          {/* Header */}
          <header className="header position-fixed">
            <div className="row">
              <div className="col-auto">
                <Link to="/homepage" target="_self" className="btn btn-light btn-44 menu-btn">
                  <i className="bi bi-arrow-left" />
                </Link>
              </div>
              <div className="col text-center">
                <div className="logo-small">
                  <img src={logo} alt />
                  <h5><span className="text-secondary fw-light">Finance</span><br />Wallet</h5>
                </div>
              </div>
              <div className="col-auto">
                <Link to='/homepage/profile' target="_self" className="btn btn-light btn-44">
                  <i className="bi bi-person-circle" />
                  <span className="count-indicator" />
                </Link>
              </div>
            </div>
          </header>
          {/* Header ends */}
          {/* main page content */}
          <div className="main-container container">
            <div className="row" style={{marginTop:"120px"}}>
              <div className="col-12 profile-page">
                <div className="clearfix" />
                <div className="circle small one" />
                <div className="circle small two" />
                <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="282.062" height="209.359" viewBox="0 0 282.062 209.359" className="menubg">
                  <defs>
                    <linearGradient id="linear-gradient" x1="0.5" x2="0.5" y2={1} gradientUnits="objectBoundingBox">
                      <stop offset={0} stopColor="#09b2fd" />
                      <stop offset={1} stopColor="#6b00e5" />
                    </linearGradient>
                  </defs>
                  <path id="profilebg" d="M751.177,233.459c-28.511,1.567-38.838,7.246-61.77,27.573s-27.623,71.926-65.15,70.883-27.624-21.369-79.744-40.132-47.13-53.005-23.676-84.8,4.009-57.671,33-75.867,83.269,30.223,127.232,21.5,64.157-41.353,82.329-26,5.953,29.138,8.773,46.369,13.786,23.5,13.786,37.91S779.688,231.893,751.177,233.459Z" transform="translate(-503.892 -122.573)" fill="url(#linear-gradient)" />
                </svg>
                <div className="row my-3 py-4" >
                  <div className="col-7 align-self-center">
                    <h1 className="mb-2"><span className="fw-light text-secondary">Hello!</span><br />{username}</h1>
                    
                  </div>

                 <form onSubmit={handleSubmit}> 
  <div className="form-group">
    <label htmlFor="exampleFormControlInput1">Name</label>
    <input type="name" value={username} onChange={(e)=>setUsername(e.target.value)} className="form-control" id="exampleFormControlInput1" placeholder="Enter your name" />
  </div>
  <div className="form-group">
    <label htmlFor="exampleFormControlInput1">Email</label>
    <input type="email" disabled value={email} onChange={(e)=>setEmail(e.target.value)} className="form-control" id="exampleFormControlInput1" placeholder="Enter your email" />
  </div>
  <div className="form-group">
    <label htmlFor="exampleFormControlInput1">Phone</label>
    <input type="phone" value={phone} onChange={(e)=>setPhone(e.target.value)} className="form-control" id="exampleFormControlInput1" placeholder="Enter your phone" />
  </div>
  <div className="form-group">
    <label htmlFor="exampleFormControlInput1">Address</label>
    <input type="text" className="form-control" value={address} onChange={(e)=>setAddress(e.target.value)} id="exampleFormControlInput1" placeholder="Address" />
  </div>
  <div className="col">
                <button type='submit' className="btn btn-default btn-lg shadow-sm w-100 hov">Update</button>
              </div>

</form>


                </div>
              </div>
            </div>
    
 
          </div>
      
        </main>
      
        <footer className="footer">
          <div className="container">
            <ul className="nav nav-pills nav-justified">
              <li className="nav-item">
                <Link className="nav-link" to='/homepage'>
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
                <button type="button" className="nav-link" data-bs-toggle="modal" data-bs-target="#menumodal" id="centermenubtn">
                  <span className="theme-radial-gradient">
                    <i className="bi bi-grid size-22" />
                  </span>
                </button>
              </li>
              <li className="nav-item">
            <Link className="nav-link" to='/homepage/transactions'>
              <span>
                <i className="nav-icon bi bi-wallet2" />
                <span className="nav-text ">Transactions</span>
              </span>
            </Link>
          </li>
          
          <li className="nav-item">
            <Link className="nav-link active" to='/homepage/profile'>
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
              <img src="assets/img/QRCode.png" alt="" className="mb-2" />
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
    
      </div>
      )
    
  }


