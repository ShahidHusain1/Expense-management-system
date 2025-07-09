import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import logo from './logo.png'


export const ResetPassword = () => {
    const navigate = useNavigate();
    const { id, token } = useParams();

    const [confirmPassword, setConfirmPassword] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Password and Confirm Password do not match");
            return; // Exit the function if passwords do not match
        }

        try {
            const response = await axios.post(`/api/v1/auth/reset-password/${id}/${token}`, { password });

            if (response.data.success) {
                toast.error("Password Reset Successfully");
                console.log('Navigating to /thankyou');
            } else {
                toast.success("Password Reset Successfully");
            }
            
            navigate('/thankyou');
            console.log('Response data:', response.data);
            console.log('Response status:', response.status);
        } catch (error) {
            console.error("An error occurred:", error);
            toast.error("An error occurred while resetting the password");
        }
    }


    return (
        <div>
            <main className="container-fluid h-100">
                <div className="row h-100">
                    <form onSubmit={handleSubmit}>
                        <div className="col-11 col-sm-11 mx-auto">
                            <div className="row">
                                <header className="header">
                                    <div className="row">
                                        <div className="col">
                                            <div className="logo-small">
                                                <img src={logo} alt="Logo" />
                                                <h5><span className="text-secondary fw-light">Finance</span><br />Wallet</h5>
                                            </div>
                                        </div>
                                        <div className="col-auto align-self-center">
                                            <Link to='/login'>Sign in</Link>
                                        </div>
                                    </div>
                                </header>
                            </div>
                        </div>
                        <div className="col-11 col-sm-11 col-md-6 col-lg-5 col-xl-3 mx-auto align-self-center py-4">
                            <h1 className="mb-3"><span className="text-secondary fw-light">Change your</span><br />password</h1>
                            <p className="text-secondary mb-4">Thank you for confirming email address </p>
                            <div className="form-group form-floating mb-3">
                                <input 
                                    type="password" 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    className="form-control" 
                                    id="password1" 
                                    placeholder="New Password" 
                                />
                                <label className="form-control-label" htmlFor="password1">New Password</label>
                            </div>
                            <div className="form-group form-floating mb-3">
                                <input 
                                    type="password" 
                                    value={confirmPassword} 
                                    onChange={(e) => setConfirmPassword(e.target.value)} 
                                    className="form-control" 
                                    id="password2" 
                                    placeholder="Confirm Password" 
                                />
                                <label className="form-control-label" htmlFor="password2">Confirm Password</label>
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
                            <div className="row">
                                <div className="col-12 d-grid">
                                    <button type="submit"  className="btn btn-default btn-lg hov shadow-sm">Update</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}
