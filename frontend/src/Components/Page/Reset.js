import React from 'react'

export const Reset = () => {
  return (
    <>
  {/* Mirrored from maxartkiller.com/website/finwallapp2/HTML/reset-password.html by HTTrack Website Copier/3.x [XR&CO'2014], Wed, 24 Jul 2024 14:22:41 GMT */}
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
    <div className="row h-100">
      <div className="col-11 col-sm-11 mx-auto">
        {/* header */}
        <div className="row">
          <header className="header">
            <div className="row">
              <div className="col">
                <div className="logo-small">
                  <img src="assets/img/logo.png" alt="" />
                  <h5>
                    <span className="text-secondary fw-light">Finance</span>
                    <br />
                    Wallet
                  </h5>
                </div>
              </div>
              <div className="col-auto align-self-center">
                <a href="signin.html">Sing in</a>
              </div>
            </div>
          </header>
        </div>
        {/* header ends */}
      </div>
      <div className="col-11 col-sm-11 col-md-6 col-lg-5 col-xl-3 mx-auto align-self-center py-4">
        <h1 className="mb-3">
          <span className="text-secondary fw-light">Change your</span>
          <br />
          password
        </h1>
        <p className="text-secondary mb-4">
          Thank you for confirming email address and username.
        </p>
        <div className="form-group form-floating mb-3 is-valid">
          <input
            type="password"
            className="form-control"
            defaultValue="maxartkiller"
            id="passowrd1"
            placeholder="New Password"
          />
          <label className="form-control-label" htmlFor="passowrd1">
            New Password
          </label>
        </div>
        <div className="form-group form-floating is-invalid mb-3">
          <input
            type="password"
            className="form-control "
            id="password"
            placeholder="Confirm Password"
          />
          <label className="form-control-label" htmlFor="password">
            Confirm Password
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
      </div>
      <div className="col-11 col-sm-11 mt-auto mx-auto py-4">
        <div className="row ">
          <div className="col-12 d-grid">
            <a
              href="thankyou.html"
              className="btn btn-default btn-lg shadow-sm"
            >
              Update
            </a>
          </div>
        </div>
      </div>
    </div>
  </main>
  {/* Required jquery and libraries */}
  {/* Customized jquery file  */}
  {/* PWA app service registration and works */}
  {/* page level custom script */}
  {/* Mirrored from maxartkiller.com/website/finwallapp2/HTML/reset-password.html by HTTrack Website Copier/3.x [XR&CO'2014], Wed, 24 Jul 2024 14:22:41 GMT */}
</>

  )
}
