import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from './logo.png'
import axios from 'axios';
import toast from 'react-hot-toast';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');


  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/v1/auth/forgot-password", { email });

      if (response.data.success) {
        toast.success(response.data.message); // Use message from response
        navigate('/login');
      } else {
        toast.error(response.data.message); // Use message from response
      }
      console.log(response);
    } catch (error) {
      console.error("Error in handleSubmit:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <main className="container-fluid h-100 " >

        <form onSubmit={handleSubmit}>


          <div className="row" style={{ height: '770px', }}>
            <div className="col-11 col-sm-11 mx-auto">
              {/* header */}
              <div className="row">
                <header className="header">
                  <div className="row">
                    <div className="col">
                      <div className="logo-small">
                        <img src={logo} alt="" />
                        <h5>
                          <span className="text-secondary fw-light">Finance</span>
                          <br />
                          Wallet
                        </h5>
                      </div>
                    </div>
                    <div className="col-auto align-self-center">
                      <Link to="/login">Sign in</Link>
                    </div>
                  </div>
                </header>
              </div>
              {/* header ends */}
            </div>
            <div className="col-11 col-sm-11 col-md-6 col-lg-5 col-xl-3 mx-auto align-self-center py-4">
              <h1 className="mb-3">
                <span className="text-secondary fw-light">Forget your</span>
                <br />
                Password?
              </h1>
              <p className="text-secondary mb-4">
                Provide your registered email address to change password.
              </p>
              <div className="form-group form-floating mb-3 is-valid">
                <input
                  type="text"
                  className="form-control"
                  defaultValue="maxartkiller"
                  id="email" required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Username"
                />
                <label className="form-control-label" htmlFor="email">
                  Email
                </label>
              </div>


            </div>

            <div className="col-11 col-sm-11 mt-auto mx-auto py-4">
              <div className="row ">
                <div className="col-12 d-grid">
                  <button
                    type='submit'
                    className="btn btn-default btn-lg shadow-sm hov"
                  >
                    Reset Password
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












