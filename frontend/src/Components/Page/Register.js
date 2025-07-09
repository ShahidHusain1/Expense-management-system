import React, { useState } from 'react'
import logo from './logo.png'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

export const Register = () => {
 
 
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword,setConfirmPassword]=useState("");
  const [address,setAddress]=useState('');
  const [phone,setPhone]=useState('');

  const navigate = useNavigate();
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/v1/auth/register", {
        email,
        username,
        password,
        address,
        phone,
        confirmPassword,
      });
      if (res && res.data.success) {
        toast.success(res.data && res.data.message);
        console.log("Your account created successfully")
        navigate("/login");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log("Your account created register error",error);
      toast.error("Something went wrong");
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
  <main
  className="container-fluid h-100"
  style={{
    minHeight: '765px'
  }}
>
<form onSubmit={handleSubmit}>
  <div className="row h-100"   >
    <div className="col-11 col-sm-11 mx-auto">
      <div className="row">
        <header className="header">
          <div className="row">
            <div className="col">
              <div className="logo-small">
                <img
                  alt=""
                  src={logo}
                />
                <h5>
                  <span className="text-secondary fw-light">
                    Digital
                  </span>
                  <br />
                  Wallet
                </h5>
              </div>
            </div>
            <div className="col-auto align-self-center">
              <Link to="/login">
                Sign in
              </Link>
            </div>
          </div>
        </header>
      </div>
    </div>
    <div className="col-11 col-sm-11 col-md-6 col-lg-5 col-xl-3 mx-auto align-self-center py-4">
      <h1 className="mb-4">
        <span className="text-secondary fw-light">
          Create
        </span>
        <br />
        new account
      </h1>
      {/* <div className="form-floating is-valid mb-3">
        <select
          className="form-control"
          id="country"
        >
          <option selected>
            United States (+1)
          </option>
          <option>
            United Kingdoms (+44)
          </option>
        </select>
        <label htmlFor="country">
          Contry
        </label>
      </div> */}





      <div className="form-floating is-valid mb-3">
        <input
          className="form-control"
          defaultValue="info@maxartkiller.com"
          id="emailphone"
          placeholder="Email"
          type="text"
          required
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />
        <label htmlFor="emailphone">
          Email 
        </label>
      </div>
      <div className="form-floating is-valid mb-3">
        <input required
          className="form-control"
          defaultValue="maxartkiller"
          id="username"
          placeholder="Username"
          type="text"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />
        <label htmlFor="username">
          Username
        </label>
      </div>
      <div className="form-floating is-valid mb-3">
        <input required
          className="form-control"
          defaultValue="maxartkiller"
          id="phone"
          placeholder="Phone"
          type="text"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />
        <label htmlFor="username">
          Phone
        </label>
      </div>
      <div className="form-floating is-valid mb-3">
        <input required
          className="form-control"
          defaultValue="maxartkiller"
          id="address"
          placeholder="Address"
          type="text"
          value={address}
          onChange={(e)=>setAddress(e.target.value)}
        />
        <label htmlFor="username">
          Address
        </label>
      </div>
      <div className="form-floating is-valid mb-3">
        <input required
          className="form-control"
          defaultValue="asdasdasdsd"
          id="password"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />
        <label htmlFor="password">
          Password
        </label>
      </div>
      <div className="form-floating is-invalid mb-3">
        <input required
          className="form-control"
          id="confirmpassword"
          placeholder="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e)=>setConfirmPassword(e.target.value)}
        />
        <label htmlFor="confirmpassword">
          Confirm Password
        </label>
        <button
          className="btn btn-link text-danger tooltip-btn"
          data-bs-original-title="Enter valid Password"
          data-bs-placement="left"
          data-bs-toggle="tooltip"
          id="passworderror"
          title=""
          type="button"
        >
          <i className="bi bi-info-circle" />
        </button>
      </div>




      <p className="mb-3">
        <span className="text-muted">
          By clicking on Sign up button, you are agree to the our{' '}
        </span>
        {' '}
        <Link to="#">
          Terms and Conditions
        </Link>
      </p>
    </div>
    <div className="col-11 col-sm-11 mt-auto mx-auto py-4">
      <div className="row ">
        <div className="col-12 d-grid">
          <button type='submit'
            className="btn btn-default btn-lg shadow-sm hov"
        
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  </div>
  </form>
</main>


</>
  )
}
