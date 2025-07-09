import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../Page/assets/img/logo.png'
import axios from 'axios'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import 'swiper/css/autoplay';

export const Stats = () => {
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);

  const navigate = useNavigate();

  const getExpenses = async () => {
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




      const response = await axios.get("/api/v1/auth/get-expense", {
        params: {
          userid: userId
        }
      });

      console.log(response.data.message)




      if (Array.isArray(response.data.message)) {
        const total = response.data.message.reduce((total, expense) => {
          return total + (expense.amount || 0);  // Ensure amount is a number
        }, 0);
        setTotalExpense(total);  // Store the total income
      }



    } catch (error) {
      console.log("Fetch issu during my expenses", error)
    }

  }
  useEffect(() => {
    getExpenses();
  }, [])
  const getIncomes = async () => {
    try {
      const responseDataString = localStorage.getItem("auth");
      if (!responseDataString) {
        throw new Error("No user data found in localStorage.");
      }
      const responseData = JSON.parse(responseDataString);
      if (!responseData.user || !responseData.user._id) {
        throw new Error("User ID is missing.");
      }
      const userId = responseData.user._id;

      const response = await axios.get("/api/v1/auth/get-income", {
        params: {
          userid: userId
        }
      });


      console.log(response.data.message);

      // Calculate total income
      if (Array.isArray(response.data.message)) {
        const total = response.data.message.reduce((total, income) => {
          return total + (income.amount || 0);  // Ensure amount is a number
        }, 0);
        setTotalIncome(total);  // Store the total income
      }
    } catch (error) {
      console.log("Fetch issue during my incomes", error);
    }
  };

  useEffect(() => {
    getIncomes();
  }, []);

  const [myExpenses, setMyexpenses] = useState([]);
  const [myIncomes, setMyIncomes] = useState([]);
  const [monthWiseExpenses, setMonthWiseExpenses] = useState({});
  const [monthwiseIncomes, setMonthwiseIncomes] = useState({});
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [years, setYears] = useState([]);

  useEffect(() => {
    getExpensesAndIncomes();
  }, []);

  useEffect(() => {
    // Update the years list whenever expenses or incomes are fetched
    const uniqueYears = new Set([
      ...Object.keys(monthWiseExpenses).map(key => key.split(' ')[1]),
      ...Object.keys(monthwiseIncomes).map(key => key.split(' ')[1]),
    ]);

    setYears(Array.from(uniqueYears).sort((a, b) => b - a));
  }, [monthWiseExpenses, monthwiseIncomes]);

  useEffect(() => {
    // Ensure selectedYear is valid
    if (years.length > 0 && !years.includes(selectedYear.toString())) {
      setSelectedYear(years[0]);
    }
  }, [years]);

  const getExpensesAndIncomes = async () => {
    try {
      const responseDataString = localStorage.getItem("auth");
      if (!responseDataString) {
        throw new Error("No user data found in localStorage.");
      }
      const responseData = JSON.parse(responseDataString);
      if (!responseData.user || !responseData.user._id) {
        throw new Error("User ID is missing.");
      }

      const userId = responseData.user._id;

      // Fetch both expenses and incomes
      const [expensesResponse, incomesResponse] = await Promise.all([
        axios.get("/api/v1/auth/get-expense", { params: { userid: userId } }),
        axios.get("/api/v1/auth/get-income", { params: { userid: userId } })
      ]);

      const expenses = expensesResponse.data.message;
      const incomes = incomesResponse.data.message;
      setMyIncomes(incomes);
      setMyexpenses(expenses);

      const totalExp = expenses.reduce((total, expense) => total + (expense.amount || 0), 0);
      setTotalExpense(totalExp);

      const totalInc = incomes.reduce((total, income) => total + (income.amount || 0), 0);
      setTotalIncome(totalInc);

      const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];

      // Process month-wise expenses
      const monthWiseExpenses = expenses.reduce((acc, expense) => {
        if (expense.date) {
          const date = new Date(expense.date);
          const monthName = monthNames[date.getMonth()];
          const year = date.getFullYear();
          const key = `${monthName} ${year}`;

          if (!acc[key]) {
            acc[key] = 0;
          }
          acc[key] += expense.amount || 0;
        }
        return acc;
      }, {});

      setMonthWiseExpenses(monthWiseExpenses);

      // Process month-wise incomes
      const monthwiseIncomes = incomes.reduce((acc, income) => {
        if (income.date) {
          const date = new Date(income.date);
          const monthName = monthNames[date.getMonth()];
          const year = date.getFullYear();
          const key = `${monthName} ${year}`;

          if (!acc[key]) {
            acc[key] = 0;
          }
          acc[key] += income.amount || 0;
        }
        return acc;
      }, {});

      setMonthwiseIncomes(monthwiseIncomes);
    } catch (error) {
      console.log("Fetch issue during my expenses or incomes", error);
    }
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Helper function to parse month-year into sortable date
  const parseMonthYear = (monthYear) => {
    const [monthName, year] = monthYear.split(' ');
    const monthIndex = monthNames.indexOf(monthName);
    return new Date(year, monthIndex);
  };

  // Filter and sort data based on selected year
  const filteredMonthWiseExpenses = Object.entries(monthWiseExpenses)
    .filter(([key]) => key.split(' ')[1] === selectedYear.toString())
    .map(([monthYear, total]) => ({ name: monthYear, expense: total }));

  const filteredMonthwiseIncomes = Object.entries(monthwiseIncomes)
    .filter(([key]) => key.split(' ')[1] === selectedYear.toString())
    .map(([monthYear, total]) => ({ name: monthYear, income: total }));

  // Create a list of all months from January to December, even if there is no data for some months
  const allMonths = monthNames.map(month => {
    const monthYear = `${month} ${selectedYear}`;
    return {
      name: monthYear,
      expense: filteredMonthWiseExpenses.find(item => item.name === monthYear)?.expense || 0,
      income: filteredMonthwiseIncomes.find(item => item.name === monthYear)?.income || 0,
    };
  });
  const sortedData = allMonths.sort((a, b) => parseMonthYear(a.name) - parseMonthYear(b.name));

  return (
    <>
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
              <Link
                to="/homepage/profile"
                target="_self"
                className="btn btn-light btn-44"
              >
                <i className="bi bi-person-circle" />
                <span className="count-indicator" />
              </Link>
            </div>
          </div>
        </header>
        {/* Header ends */}
        {/* main page content */}
        <div className="main-container container " style={{ marginTop: "120px" }}>
          {/* chart js areachart*/}
          <div className="row">
            <div className="col-12 overflow-hidden">
              {/* calendar */}


              <div className="row">
                <div className="col position-relative align-self-center">

                  <h6 className="mb-1">Expenses/Incomes</h6>
                  <div >
                    <label htmlFor="year-select">Select Year: </label>
                    <select
                      id="year-select"
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(Number(e.target.value))}
                      style={{ padding: '0.5rem', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
                    >
                      {years.map(year => <option key={year} value={year}>{year}</option>)}
                    </select>
                  </div>
                </div>
                <div className="col-auto align-self-center">
                  <button className="btn btn-light btn-44 daterange-btn">
                    <i className="bi bi-calendar-range size-22" />
                  </button>
                </div>
              </div>
              <br />
              <div>

                <div style={{ width: '100%', height: '60vh', padding: '1rem', marginTop: "-40px" }}>
                  <ResponsiveContainer>
                    <AreaChart data={sortedData} margin={{ top: 20, right: 20, left: 10, bottom: 10 }}>
                      <defs>
                        <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: '0.8rem' }}
                        tickMargin={10}
                        angle={-45}
                        textAnchor="end"
                      />
                      <YAxis
                        tick={{ fontSize: '0.8rem' }}
                        tickMargin={10}
                      />
                      <CartesianGrid strokeDasharray="3 3" />
                      <Tooltip
                        wrapperStyle={{ fontSize: '0.8rem' }}
                      />
                      <Area type="monotone" dataKey="income" stroke="#82ca9d" fillOpacity={1} fill="url(#colorIncome)" />
                      <Area type="monotone" dataKey="expense" stroke="#8884d8" fillOpacity={1} fill="url(#colorExpense)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>
          {/* income expense */}
          <div className="row">
            <div className="col-6 col-md-3">
              <div className="card mb-4">
                <div className="card-body">
                  <div className="row">
                    <div className="col-auto">
                      <div className="circle-small">
                        <div id="circleprogresstwo" />
                        <div className="avatar avatar-30 bg-success text-white rounded-circle">
                          <i className="bi bi-arrow-down-left" />
                        </div>
                      </div>
                    </div>
                    <div className="col-auto align-self-center ps-0">
                      <p className="size-10 mb-1 text-secondary">Income</p>
                      <p> {totalIncome}</p>
                    </div>
                  </div>
                </div>
                <div className="smallchart">
                  <canvas id="smallchart2" className="mw-100" />
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="card mb-4">
                <div className="card-body">
                  <div className="row">
                    <div className="col-auto">
                      <div className="circle-small">
                        <div id="circleprogressthree" />
                        <div className="avatar avatar-30 bg-danger text-white rounded-circle">
                          <i className="bi bi-arrow-up-right" />
                        </div>
                      </div>
                    </div>
                    <div className="col-auto align-self-center ps-0">
                      <p className="size-10 mb-1 text-secondary">Expense</p>
                      <p>{totalExpense}</p>
                    </div>
                  </div>
                </div>
                <div className="smallchart">
                  <canvas id="smallchart3" className="mw-100" />
                </div>
              </div>
            </div>
          </div>
          {/* cards expense data  */}

          {/* swiper credit cards */}

          {/* My Frequent Payments */}


          {/* Top Categories  */}
          <div className="row mb-3">
            <div className="col">
              <h6 className="title">Top Categories</h6>
            </div>
          </div>
          {/* swiper categories cards */}
          <div className="row mb-3">
            <div className="col-12 px-0">
              <div className="swiper-container connectionwiper">
                <div className="swiper-wrapper">
                  <Swiper
                    modules={[Navigation, Pagination]}
                    slidesPerView={7}

                  >


                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-house size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          1.5k
                          <small className="text-success ">
                            18.2
                            <i className="bi bi-arrow-up" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">Rent</p>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-controller size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          2.48k
                          <small className="text-success ">
                            17.4
                            <i className="bi bi-arrow-up" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">Gaming</p>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-gift size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          250
                          <small className="text-success ">
                            5.45
                            <i className="bi bi-arrow-up" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">Gifts</p>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-flower1 size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          1.5k
                          <small className="text-danger">
                            25.5
                            <i className="bi bi-arrow-down" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">Gardening</p>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-bag size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          1.5k
                          <small className="text-success ">
                            25.84
                            <i className="bi bi-arrow-up" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">shopping</p>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-house size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          1.5k
                          <small className="text-success ">
                            18.2
                            <i className="bi bi-arrow-up" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">Rent</p>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-controller size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          2.48k
                          <small className="text-success ">
                            17.4
                            <i className="bi bi-arrow-up" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">Gaming</p>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-gift size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          250
                          <small className="text-success ">
                            5.45
                            <i className="bi bi-arrow-up" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">Gifts</p>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-flower1 size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          1.5k
                          <small className="text-danger">
                            800
                            <i className="bi bi-arrow-down" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">Gardening</p>
                      </div>
                    </SwiperSlide>

                    <SwiperSlide>
                      <div className="swiper-slide text-center">
                        <div className="card bg-opac-50 mb-2">
                          <div className="card-body p-1">
                            <div className="avatar avatar-70 bg-white text-color-theme rounded-18 shadow-sm">
                              <i className="bi bi-bag size-24" />
                            </div>
                          </div>
                        </div>
                        <p className="mb-1 small">
                          1.5k
                          <small className="text-success ">
                            25.84
                            <i className="bi bi-arrow-up" />
                          </small>
                        </p>
                        <p className="mb-0 text-secondary size-10">shopping</p>
                      </div>
                    </SwiperSlide>
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
          {/* upcoming payments */}

          <div className="row mb-4">
            <div className="col-12">
              <div className="card">
                <div className="card-body p-0">
                  <ul className="list-group list-group-flush bg-none">
                    <li className="list-group-item">

                    </li>

                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* main page content ends */}
      </main>
      {/* Page ends*/}
      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <ul className="nav nav-pills nav-justified">
            <li className="nav-item">
              <Link className="nav-link" to="/homepage">
                <span>
                  <i className="nav-icon bi bi-house" />
                  <span className="nav-text">Home</span>
                </span>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/homepage/stats">
                <span>
                  <i className="nav-icon bi bi-binoculars" />
                  <span className="nav-text">Statistics</span>
                </span>
              </Link>
            </li>
            <li className="nav-item centerbutton">
              <button
                type="button"
                className="nav-link"
                data-bs-toggle="modal"
                data-bs-target="#menumodal"
                id="centermenubtn"
              >
                <span className="theme-radial-gradient">
                  <i className="bi bi-grid size-22" />
                </span>
              </button>
            </li>
            <li className="nav-item">
              <Link className="nav-link " to='/homepage/transactions'>
                <span>
                  <i className="nav-icon bi bi-wallet2" />
                  <span className="nav-text ">Transactions</span>
                </span>
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to='/homepage/profile'>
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
                    onClick={() => navigate('/homepage/myincomes')}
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
                    onClick={() => navigate('/homepage/send')}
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
                    onClick={() => navigate('/homepage/received')}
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
                    onClick={() => navigate('/homepage/myexpenses')}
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
      {/* Footer ends*/}
      {/* Required jquery and libraries */}
      {/* Customized jquery file  */}
      {/* Chart js script */}
      {/* Progress circle js script */}
      {/* swiper js script */}
      {/* daterange picker script */}
      {/* page level custom script */}
      {/* Mirrored from maxartkiller.com/website/finwallapp2/HTML/stats.html by HTTrack Website Copier/3.x [XR&CO'2014], Wed, 24 Jul 2024 14:22:54 GMT */}
    </>

  )
}
