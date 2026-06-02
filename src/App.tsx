// import React from 'react';
// import './App.css';
// import MyComponent from './MyComponent';

// const App: React.FC = () => {
//   return (
//     <div className="App" style={{ padding: '2rem' }}>
//       <h1>Posting Options</h1>
//       <MyComponent />
//     </div>
//   );
// };

// export default App;

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Sidebar from './Maincs/Sidebar';
import Indent from './Subpage/Indent';
import Sourcing from './Subpage/Sourcing';
import ApplicantTracking from './Subpage/Applicant';
import Screening from './Subpage/Screening';
import Offermanage from './Subpage/Offermanage';
import EmployeeOnBoard from './Subpage/Emponboard';
import EmployeeInduction from './Subpage/Empinduction';
import Dashboard from './Mulpages/Dashboard';
import Employee from './Mulpages/Employee'; 
import TimeAttendance from './Mulpages/TimeAttendance';
import Logout from './Mulpages/Logout';
import Help from './Mulpages/Help';
import Tds from './Mulpages/Tds';
import Timesheet from './Mulpages/Timesheet';
import Payslip from './Mulpages/Payslip';
import Payroll from './Mulpages/Payroll';
import NavBar from "./Maincs/Navbar";
import { useState } from 'react';
import './App.css'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSidebarHover = (isOpen: boolean) => {
    setIsSidebarOpen(isOpen);
  };
  
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* NavBar at the top */}
        <NavBar isSidebarOpen={isSidebarOpen} />  {/* Pass sidebar state */}

        <div style={{ display: 'flex', flex: 1, height: '100vh', overflow: 'hidden' }}>
          {/* Sidebar with hover detection */}
          <Sidebar isOpen={isSidebarOpen} onHover={handleSidebarHover} />

          {/* Main content area with scrolling applied only to this area */}
          <div
            className="content"
            style={{
              padding: '1.25rem',
              paddingTop: '6.5rem', // To accommodate the navbar
              flex: 1,
              height: '100%',
                   // Scroll only the content area
              marginLeft: isSidebarOpen ? '13.5rem' : '5rem', // Adjust for sidebar hover
              transition: 'margin-left 0.3s ease',
            }}
          >
            <Routes>
              <Route path="/Payroll" element={<Payroll />} />
              <Route path="/Payslip" element={<Payslip />} />
              <Route path="/Timesheet" element={<Timesheet />} />
              <Route path="/Tds" element={<Tds />} />
              <Route path="/Help" element={<Help />} />
              <Route path="/logout" element={<Logout />} />
              <Route path="/TimeAttendance" element={<TimeAttendance />} />
              <Route path="/Employee" element={<Employee />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/indent" element={<Indent />} />
              <Route path="/sourcing" element={<Sourcing />} />
              <Route path="/applicant-tracking" element={<ApplicantTracking />} />
              <Route path="/screening" element={<Screening />} />
              <Route path="/offermanage" element={<Offermanage />} />
              <Route path="/employee-onboarding" element={<EmployeeOnBoard />} />
              <Route path="/employee-induction" element={<EmployeeInduction />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;

