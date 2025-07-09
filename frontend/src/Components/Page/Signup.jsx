import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

export const Signup = () => {
 
 
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword,setConfirmPassword]=useState("");

  const navigate = useNavigate();
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/v1/auth/register", {
        email,
        username,
        password,
        confirmPassword,
      });
      if (res && res.data.success) {
        toast.success(res.data && res.data.message);
        navigate("/login");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };
  return (



    <>
  <main
 
>
<form onSubmit={handleSubmit}>
  <div className="row h-100"   >
   





      <div className="form-floating is-valid mb-3">
        <input
          className="form-control"
          defaultValue="info@maxartkiller.com"
          id="emailphone"
          placeholder="Email or Phone"
          type="text"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />
        <label htmlFor="emailphone">
          Email or Phone
        </label>
      </div>
      <div className="form-floating is-valid mb-3">
        <input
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
        <input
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
        <input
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

      <div className="row ">
        <div className="col-12 d-grid">
          <button type='submit'
            className="btn btn-default btn-lg shadow-sm"
        
          >
            Sign Up
          </button>
        </div>
      </div>
   
  </form>
</main>


</>
  )
}
