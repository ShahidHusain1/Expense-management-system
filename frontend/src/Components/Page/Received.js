import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import logo from '../Page/assets/img/logo.png';
import Select from 'react-select';

export const Received = () => {
  const [selectCategory, setSelectCategory] = useState(null);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customCategory, setCustomCategory] = useState('');
  
  const [inputState, setInputState] = useState({
    title: '',
    amount: '',
    date: '',
    category: '',
    description: ''
  });

  const { title, amount, date, description } = inputState;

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
    setInputState({ ...inputState, [name]: e.target.value });
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    try {
      const responseDataString = localStorage.getItem('auth');
      if (!responseDataString) {
        throw new Error('No user data found in localStorage.');
      }
      const responseData = JSON.parse(responseDataString);
      if (!responseData.user || !responseData.user._id) {
        throw new Error('User ID is missing.');
      }
      const userId = responseData.user._id;
      const expdata = { title, amount, date, category: selectCategory?.value === 'others' ? customCategory : selectCategory?.value, description, userid: userId };
      const { data } = await axios.post('/api/v1/auth/add-income', expdata);
      if (!data) {
        toast.error('Income not created');
      } else {
        toast.success('Income created successfully');
      }
    } catch (error) {
      console.error(error);
      toast.error('Your Income not created');
    }
  };

  return (
    <>
      <main className="h-100">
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
                  <span className="text-secondary fw-light">Digital</span>
                  <br />
                  Wallet
                </h5>
              </div>
            </div>
            <div className="col-auto">
              <a href="profile.html" target="_self" className="btn btn-light btn-44">
                <i className="bi bi-person-circle" />
                <span className="count-indicator" />
              </a>
            </div>
          </div>
        </header>
        <form onSubmit={handleOnSubmit}>
          <div className="main-container container">
            <div className="row" style={{ marginTop: '52px' }}>
              <div className="col-12 text-center mt-5">
                <input
                  type="text"
                  id="amount"
                  value={amount}
                  onChange={handleInput('amount')}
                  className="trasparent-input text-center"
                  defaultValue={100.0}
                  required
                  placeholder="Enter Amount"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="form-group form-floating is-valid mb-1">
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
                <div className="form-group form-floating is-valid mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    placeholder="Title"
                    required
                    defaultValue="Need Help"
                    value={title}
                    name="title"
                    onChange={handleInput('title')}
                  />
                  <label className="form-control-label" htmlFor="title">
                    Title
                  </label>
                </div>
                <div className="form-group form-floating is-valid mb-4">
                  <input
                    className="form-control"
                    id="description"
                    placeholder="Description"
                    required
                    defaultValue="Need help 3 months medical emergency \n"
                    value={description}
                    name="description"
                    onChange={handleInput('description')}
                  />
                  <label className="form-control-label" htmlFor="description">
                    Description
                  </label>
                </div>
                <div className="form-group form-floating is-valid mb-4">
                  <DatePicker
                    id="date"
                    placeholder="Enter A Date"
                    selected={date}
                    dateFormat="dd/MM/yyyy"
                    onChange={(date) => setInputState({ ...inputState, date })}
                    customInput={<input type="text" required className="form-control" placeholder="Date" />}
                  />
                  <label className="form-control-label" style={{ marginTop: '-19px' }} htmlFor="date">
                    Date
                  </label>
                </div>
              </div>
            </div>
            <div className="row mb-4">
              <div className="col-12">
                <button
                  type="submit"
                  className="btn btn-default btn-lg shadow-sm w-100 hov"
                >
                  Add Income
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>
    </>
  );
};
