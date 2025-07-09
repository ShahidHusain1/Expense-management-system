import axios from "axios";
import React, { useContext, useEffect, useRef, useState } from "react"
import { useAuth } from "../../context/auth";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import toast from 'react-hot-toast';


const GlobalContext = React.createContext();

export const GlobalProvider = ({ children }) => {

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('')
  const navigate = useNavigate();
  const linkRef = useRef();

  const focusLink = () => {
    if (linkRef.current) {
      linkRef.current.focus();
    }
  };

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [auth, setAuth] = useAuth();
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [myincomes, setMyincomes] = useState([]);
  const [myexpenses, setMyexpenses] = useState([]);



  // Assuming you have a function to get the token from localStorage
  const getToken = () => localStorage.getItem("auth") ? JSON.parse(localStorage.getItem("auth")).token : null;

  // Adding the token to axios requests
  const token = getToken();

  axios.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : '';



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
      const usernam = responseData.user.username;
      const usermail = responseData.user.email;
      setEmail(usermail)
      setUsername(usernam);
      console.log(responseData.token)
      const token = responseData.token;

      const response = await axios.get("/api/v1/auth/get-expense", {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          userid: userId
        }
      });
      setMyexpenses(response.data.message);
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

  useEffect(() => {
    // Calculate the dates when the component mounts or myexpenses changes
    const calculateDates = () => {
      const dates = history ? history.map(item => new Date(item.date)).filter(date => !isNaN(date))
        : [];

      if (dates.length === 0) {
        console.error("No valid dates found.");
        return;
      }

      // Find the minimum and maximum dates
      const minDate = new Date(Math.min(...dates.map(date => date.getTime())));
      const maxDate = new Date(Math.max(...dates.map(date => date.getTime())));

      // Add one day to the minimum and maximum dates
      minDate.setDate(minDate.getDate() + 1);
      maxDate.setDate(maxDate.getDate() + 1);

      // Format dates for display
      const formatDate = date => date.toISOString().split('T')[0]; // YYYY-MM-DD format

      // Update state
      setStartDate(formatDate(minDate));
      setEndDate(formatDate(maxDate));
    };

    calculateDates();
  }, [myexpenses]);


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

      setMyincomes(response.data.message); // Store the income data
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



  const handleLogout = () => {
    setAuth({
      ...auth,
      user: null,
      token: "",
    });
    localStorage.removeItem("auth");
    toast.success("Logout Successfully");
    navigate('/login')
  };

  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', options);
  };


  const date = new Date();
  // Get day, month name, and year
  let day = date.getDate();
  let monthName = date.toLocaleString('default', { month: 'long' }); // Full month name
  let year = date.getFullYear();

  // Format the date in "day-monthName-year" format
  let currentDate = `${day} ${monthName} ${year}`;
  console.log(currentDate);

  const exportfilterPdfHandler = () => {
    const doc = new jsPDF();
    // Add a title with an image to the PDF
    doc.setFontSize(24);
    doc.setTextColor('white');
    doc.setFillColor('red');
    doc.rect(0, 0, 210, 40, 'F'); // Draw a filled rectangle for the title background
    doc.text(`${username}`, 105, 20, { align: 'center' });


    // Add an image to the PDF
    const imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJ0oOHdd36iYUl2kXN62cpIrxLe3dXUqsPQ&s";
    doc.addImage(imageUrl, 'JPEG', 3, 3, 50, 30);

    // Move the cursor down to start the table
    doc.setFontSize(12);
    doc.setTextColor('black');
    doc.text(`${email}`, 90, 25);



    // Create table
    autoTable(doc, {
      startY: 41,
      head: [['Sr.No', 'Title', 'Category', 'Description', 'Amount', "Date"]],
      body: filteredData.map((item, index) => [index + 1, item.title, item.category, item.description, item.type === 'income' ? +item.amount : -item.amount,
      formatDate(item.date)])
      ,
      theme: 'grid',
      headStyles: { fillColor: 'orange' },
      bodyStyles: { fillColor: 'yellow' },
      margin: { top: 60 },

      foot: [
        ['Total', '', '', '', totalIncome.toFixed(2), ''] // Add total row
      ],
      footStyles: { fillColor: 'black' }, // Style the footer row

    });

    // Save the PDF
    doc.save('myfilterIncomedata.pdf');
  };

  const normalizeStartDate = (date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0); // Set to start of the day
    return d;
  };

  const normalizeEndDate = (date) => {
    const d = new Date(date);
    d.setHours(23, 59, 59, 999);
    return d;
  }


  // Convert start and end dates to Date objects
  const startDatee = normalizeStartDate(startDate);
  const endDatee = normalizeEndDate(endDate);





  const transactionHistory = () => {
    // Ensure both myincomes and myexpenses are arrays
    const validIncomes = Array.isArray(myincomes) ? myincomes : [];
    const validExpenses = Array.isArray(myexpenses) ? myexpenses : [];

    // Combine the arrays
    const history = [...validIncomes, ...validExpenses];

    // Sort the combined history array by the createdAt date in descending order
    history.sort((a, b) => new Date(b.date) - new Date(a.date));

    return history;
  };

  // Call the function and log the result
  const sortedHistory = transactionHistory();
  console.log(sortedHistory);

  const [...history] = transactionHistory();


  // Filter the array based on date range
  const filteredData = history ? history.filter(item => {
    const itemDate = new Date(item.date); // Use item[1].date to access the date property
    return !isNaN(itemDate.getTime()) && itemDate >= startDatee && itemDate <= endDatee;
  }) : [];

  console.log("Filtered Data:", filteredData);


  return (
    <GlobalContext.Provider value={{ username, email, myexpenses, myincomes, history, handleLogout, currentDate, startDate, endDate, setStartDate, setEndDate, linkRef, totalIncome, focusLink, totalExpense, normalizeEndDate, formatDate, exportfilterPdfHandler }}>
      {children}
    </GlobalContext.Provider>

  )

}

export const useGlobalContext = () => {
  return useContext(GlobalContext)
}