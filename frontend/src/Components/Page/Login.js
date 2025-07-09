import React, { useState } from 'react'
import logo from './logo.png'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/auth';
export const Login = () => {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  
  const [auth,setAuth]=useAuth();
  
const navigate=useNavigate();
const location=useLocation();
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("/api/v1/auth/login", {
      email,
      password,
    });
    if (res && res.data.success) {
      // toast.success(res.data && res.data.message);
      toast.success("Login Successfully");
      setAuth({
        ...auth,
        user: res.data.user,
        token: res.data.token,
      });
      localStorage.setItem("auth", JSON.stringify(res.data));
    
      navigate(location.state || "/homepage");
    } else {
      toast.error(res.data.message);
    }
    console.log(localStorage.getItem("auth"));
  } catch (error) {
    console.log(error);
    toast.error("Email or Password not matched");
  }
};
  return (
    <>
    {/* Mirrored from maxartkiller.com/website/finwallapp2/HTML/signin.html by HTTrack Website Copier/3.x [XR&CO'2014], Wed, 24 Jul 2024 14:22:21 GMT */}
    <meta charSet="utf-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, shrink-to-fit=no"
    />
    <meta name="description" content="" />
    <meta name="author" content="" />
    <meta name="generator" content="" />
    <title>finwallapp V2.0 - Mobile HTML template</title>
    {/* manifest meta */}
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <link rel="manifest" href="manifest.json" />
    {/* Favicons */}
    <link
      rel="apple-touch-icon"
      href="assets/img/favicon180.png"
      sizes="180x180"
    />
    <link
      rel="icon"
      href="assets/img/favicon32.png"
      sizes="32x32"
      type="image/png"
    />
    <link
      rel="icon"
      href="assets/img/favicon16.png"
      sizes="16x16"
      type="image/png"
    />
    {/* Google fonts*/}
    <link rel="preconnect" href="https://fonts.googleapis.com/" />
    <link
      href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap"
      rel="stylesheet"
    />
    {/* bootstrap icons */}
    <link
      rel="stylesheet"
      href="../../../../cdn.jsdelivr.net/npm/bootstrap-icons%401.5.0/font/bootstrap-icons.css"
    />
    {/* style css for this template */}
    <link href="assets/css/style.css" rel="stylesheet" id="style" />
    {/* loader section */}
    {/* <div className="container-fluid loader-wrap">
      <div className="row h-100">
        <div className="col-10 col-md-6 col-lg-5 col-xl-3 mx-auto text-center align-self-center">
          <div className="logo-wallet">
            <div className="wallet-bottom"></div>
            <div className="wallet-cards" />
            <div className="wallet-top"></div>
          </div>
          <p className="mt-4">
            <span className="text-secondary">Track finance with Wallet app</span>
            <br />
            <strong>Please wait...</strong>
          </p>
        </div>
      </div>
    </div> */}
    {/* loader section ends */}
    {/* Begin page content */}
    <main className="container-fluid h-100 ">

      <form onSubmit={handleSubmit}>
      <div className="row " style={{height:'770px',}}>
        <div className="col-11 col-sm-11 mx-auto">
          {/* header */}
          <div className="row">
            <header className="header">
              <div className="row">
                <div className="col">
                  <div className="logo-small">
                    <img src={logo} alt="" />
                    <h5>
                      <span className="text-secondary fw-light">Digital </span>
                      <br />
                      Wallet
                    </h5>
                  </div>
                </div>
                <div className="col-auto align-self-center">
                  <Link to="/register">Sign up</Link>
                </div>
              </div>
            </header>
          </div>
          {/* header ends */}
        </div>
        <div className="col-11 col-sm-11 col-md-6 col-lg-5 col-xl-3 mx-auto align-self-center py-4">
          <h1 className="mb-4">
            <span className="text-secondary fw-light">Sign in to</span>
            <br />
            your account
          </h1>
          <div className="form-group form-floating mb-3 is-valid">
            <input
              type="text"
              className="form-control"
              defaultValue="maxartkiller"
              id="email"
              placeholder="Email"
              value={email}
              required
              onChange={(e)=>setEmail(e.target.value)}
            />
            <label className="form-control-label" htmlFor="email">
              Email
            </label>
          </div>
          <div className="form-group form-floating is-invalid mb-3">
            <input
              type="password"
              className="form-control "
              id="password"
              placeholder="Password"
              value={password}
              required
              onChange={(e)=>setPassword(e.target.value)}
            />
            <label className="form-control-label" htmlFor="password">
              Password
            </label>
            <button
              type="button"
              className="text-danger tooltip-btn"
              data-bs-toggle="tooltip"
              data-bs-placement="left"
              title="Enter valid Password"
              id="passworderror"
            >
              <i className="bi bi-info-circle" />
            </button>
          </div>
          <p className="mb-3 text-end">
            <Link to='/forgot-password' className="">
              Forgot your password?
            </Link>
          </p>
        </div>
        <div className="col-11 col-sm-11 mt-auto mx-auto py-4">
          <div className="row ">
            <div className="col-12 d-grid">
              <button type='submit' className="btn btn-default btn-lg shadow-sm hov">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
      </form>
    </main>
    {/* Required jquery and libraries */}
    {/* Customized jquery file  */}
    {/* PWA app service registration and works */}
    {/* page level custom script */}
    {/* Mirrored from maxartkiller.com/website/finwallapp2/HTML/signin.html by HTTrack Website Copier/3.x [XR&CO'2014], Wed, 24 Jul 2024 14:22:25 GMT */}
  </>
  
  )
}
