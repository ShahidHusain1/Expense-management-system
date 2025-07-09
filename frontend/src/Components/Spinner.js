import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
const Spinner = ({ path = "login" }) => {
  const [count, setCount] = useState(3);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prevValue) => --prevValue);
    }, 1000);
    count === 0 &&
      navigate(`/${path}`, {
        state: location.pathname,
      });
    return () => clearInterval(interval);
  }, [count, navigate, location, path]);
  return (
    <>
     
     <div style={{height:"100vh"}} className="container-fluid loader-wrap">
    <div className="row h-100">
      <div className="col-10 col-md-6 col-lg-5 col-xl-3 mx-auto text-center align-self-center">
        <div className="logo-wallet">
          <div className="wallet-bottom">
          </div>
          <div className="wallet-cards" />
          <div className="wallet-top">
          </div>
        </div>
        <p className="mt-4"><span className="text-secondary">Track finance with Wallet app</span><br /><strong>Please
            wait...</strong></p>
      </div>
    </div>
  </div>

    </>
  );
};

export default Spinner;