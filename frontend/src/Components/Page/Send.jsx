import React, { useEffect, useState } from 'react'
import DatePicker from 'react-datepicker'
import { Link } from 'react-router-dom'
import logo from '../Page/assets/img/logo.png'
import axios from 'axios';
import toast from 'react-hot-toast';
import Select from 'react-select';

export const Send = () => {
  const [selectCategory, setSelectCategory] = useState(null);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customCategory, setCustomCategory] = useState('');

  const [inpurtState,setInputState]=useState(
      {
          title:"",
          amount:'',
          date:'',
          category:'',
          description:''
      }
  );
  const { title,amount,date,category,description}= inpurtState;
  
  const initialOptions = [
    { label: 'Salary', value: 'salary' },
    { label: 'Freelancing', value: 'freelancing' },
    { label: 'Stocks', value: 'stocks' },
    { label: 'Investment', value: 'investment' },
    { label: 'Bitcoin', value: 'bitcoin' },
    { label: 'Rent', value: 'rent' },
    { label: 'Gifts', value: 'gifts' },
    { label: 'Gardening', value: 'gardening' },
    { label: 'Shopping', value: 'shopping' },
    { label: 'Electronics', value: 'electronics' },
    { label: 'Transport', value: 'transport' },
    { label: 'Music', value: 'music' },
    { label: 'Accessories', value: 'accessories' },
    { label: 'Camera', value: 'camera' },
    { label: 'Jewellery', value: 'jewellery' },
    { label: 'Youtube', value: 'youtube' },
    { label: 'Others', value: 'others' }
  ];

  const [options, setOptions] = useState(initialOptions);

  const customStyles = {
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#bde4ff' : '#ffffff',
      color: state.isSelected ? '#000000' : '#000000',
      padding: 5,
      cursor: 'pointer'
    }),
    menu: (provided) => ({
      ...provided,
      zIndex: 9999,
      cursor: 'pointer'
    })
  };

  const handleInputChange = (inputValue) => {
    setOptions(
      initialOptions.filter(opt => opt.label.toLowerCase().includes(inputValue.toLowerCase()))
    );
  };

  useEffect(() => {
    setOptions(initialOptions);
  }, []); // Empty dependency array means this effect runs once when the component mounts

  const handleChange = (selectOption) => {
    setSelectCategory(selectOption);
    if (selectOption.value === 'others') {
      setShowCustomInput(true);
    } else {
      setShowCustomInput(false);
      setCustomCategory(''); // Clear custom category if not 'others'
    }
  };

  useEffect(() => {
    if (selectCategory) {
      setInputState(prevState => ({
        ...prevState,
        category: selectCategory.value === 'others' ? customCategory : selectCategory.value
      }));
    }
  }, [selectCategory, customCategory]);

  const handleInput = (name) => (e) => {
    setInputState({ ...inpurtState, [name]: e.target.value });
  };
  
  const handleOnSubmit =async(e)=>{
    e.preventDefault();
    try {
      const responseDataString = localStorage.getItem("auth");   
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
      //const userId = '';
      console.log("User ID:", userId);
      const expdata={title,
        amount,date,category,description,userid:userId};
        console.log(expdata);
      const {data}=await axios.post("/api/v1/auth/add-expense", expdata)
      if(!data){
        toast.error("Your expense not created")
      }else{
        toast.success("Your expense created Successfully");
      }
      
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  }

  return (
    <>

    
    {/* loader section */}
  
    {/* loader section ends */}
    {/* Begin page */}
    <main className="h-100">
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
      {/* Header ends */}
      {/* main page content */}
      
      
      <form onSubmit={handleOnSubmit}>

      
      
      <div className="main-container container">
        {/* select Amount */}
        <div className="row" style={{marginTop:"52px"}}>
    <div className="col-12 text-center mt-5">
      <input
        type="text"
        id={amount} value={amount} onChange={handleInput('amount')} 
        className="trasparent-input text-center"
        defaultValue={100.0}
        required
        placeholder="Enter Amount"
      />
  
    </div>
  </div>
        {/* group user */}
        <div className="row">
          <div className="col-12">
          <div className="form-group form-floating is-valid mb-1">
      
      <br/>
      <div className="form-group">
                    <Select
                      options={options}
                      value={selectCategory}
                      onChange={handleChange}
                      styles={customStyles}
                      onInputChange={handleInputChange}
                      className="text-dark bg-none"
                      placeholder="Select Category"
                    />
                    {showCustomInput && (
                      <input
                        type="text"
                        id="customCategory"
                        className="form-control text-dark"
                        value={customCategory}
                        onChange={(e) => setCustomCategory(e.target.value)}
                        placeholder="Custom category"
                        style={{ width: '100%', marginTop: '15px' }}
                      />
                    )}
                  </div>
   </div>
            {/* <div className="card mb-4">
              <div className="card-body">
                <div className="row">
                  <div className="col-auto">
                    <div className="card">
                      <div className="card-body p-1">
                        <div className="form-check avatar">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="contact1"
                            defaultChecked=""
                          />
                          <label
                            htmlFor="contact1"
                            className="avatar avatar-44 shadow-sm rounded-15"
                          >
                            <img src="assets/img/user1.jpg" alt="" />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col align-self-center ps-0">
                    <p className="mb-1 text-color-theme">Maxartkiller</p>
                    <p className="text-secondary size-12">+4789680000000</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="card mb-4">
              <div className="card-header border-0">
                <p>Selected Contacts</p>
              </div>
              <div className="card-body pt-0">
                <div className="row">
                  <div className="col-auto">
                    <div className="avatar-group">
                      <div className="avatar avatar-50 rounded-20 shadow-sm bg-white p-1">
                        <img
                          src="assets/img/user2.jpg"
                          alt=""
                          className="rounded-15"
                        />
                      </div>
                      <div className="avatar avatar-50 rounded-20 shadow-sm bg-white p-1">
                        <img
                          src="assets/img/user3.jpg"
                          alt=""
                          className="rounded-15"
                        />
                      </div>
                      <div className="avatar avatar-50 rounded-20 shadow-sm bg-white p-1">
                        <img
                          src="assets/img/user4.jpg"
                          alt=""
                          className="rounded-15"
                        />
                      </div>
                      <div className="avatar avatar-50 rounded-20 shadow-sm bg-white p-1">
                        <img
                          src="assets/img/user1.jpg"
                          alt=""
                          className="rounded-15"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col align-self-center ps-0">
                    <p className="text-secondary small">
                      +15
                      <br />
                      More
                    </p>
                  </div>
                </div>
              </div>
            </div> */}
            <div className="form-group form-floating is-valid mb-3">
              <input
                type="text"
                className="form-control "
                id="Subject" required
                placeholder="Subject"
                defaultValue="Need Help"
                value={title} name={'title'} onChange={handleInput('title')}
              />
              <label className="form-control-label" htmlFor="Subject">
                Tittle
              </label>
            </div>
            <div className="form-group form-floating is-valid mb-4">
              <input
                className="form-control "
                id="description"
                placeholder="Description" required
                defaultValue={
                  "Need help 3 months medical emergency \n  "}
                 value={description} name={'description'} onChange={handleInput('description')}
                
              />
              <label className="form-control-label" htmlFor="description">
                Description
              </label>
            </div>

          

            <div className="form-group form-floating is-valid mb-4" >



            <DatePicker id='date' placeholder='Enter A Date' selected={date} dateFormat="dd/MM/yyyy" onChange={(date)=>{setInputState({...inpurtState,date:date})}} 
            
            customInput={<input required type="text" className="form-control" id="description" placeholder="Description" />}
            
            />
            <label className="form-control-label" style={{marginTop :" -19px"}} htmlFor='description'>
                Date
              </label>
              
            </div>
          </div>
        </div>
        {/* send requet button */}
        <div className="row mb-4">
          <div className="col-12 ">
            <button type='submit'
            
              className="btn btn-default btn-lg shadow-sm w-100 hov"
            >
              Add Expense
            </button>
          </div>
        </div>
      </div>
      </form>
      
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
    {/* Mirrored from maxartkiller.com/website/finwallapp2/HTML/receivemoney.html by HTTrack Website Copier/3.x [XR&CO'2014], Wed, 24 Jul 2024 14:22:53 GMT */}
  </>
  )
}
