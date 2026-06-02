
import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';  
import { List, Box, Collapse, ListItemButton, Typography } from '@mui/material';
import ListItem from '@mui/material/ListItem';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ListItemIcon from '@mui/material/ListItemIcon';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ListItemText from '@mui/material/ListItemText';
import './Sidebar.css';  
import oliver from '../assets/SidebarSvg/oliver.svg';
import dashboardicon from '../assets/SidebarSvg/Dashboardicon.svg';
import Employee from '../assets/SidebarSvg/Emp.svg';
import hiring from '../assets/SidebarSvg/Hiring.svg';
import logout from '../assets/SidebarSvg/Logout.svg';
import indent from '../assets/SidebarSvg/indent.svg';
import sourcing from "../assets/SidebarSvg/sourcing.svg"
import Applicant from '../assets/SidebarSvg/applicant.svg';
import screening from "../assets/SidebarSvg/screening.svg";
import offermange from "../assets/SidebarSvg/offermanage.svg"
import EmpOnboard from "../assets/SidebarSvg/EmpOnboard.svg"
import Empinduction from "../assets/SidebarSvg/EmpInd.svg"
import time from "../assets/SidebarSvg/Time.svg"
import LeaveManagement from "../assets/SidebarSvg/leaveManage.svg"
import PerformanceManagement from "../assets/SidebarSvg/performance.svg"
import help from "../assets/SidebarSvg/help.svg"
import TDS from "../assets/SidebarSvg/TDS.svg"
import Timesheet from "../assets/SidebarSvg/timesheet.svg"
import payslip from "../assets/SidebarSvg/payslip.svg"
import payroll from "../assets/SidebarSvg/Payroll.svg"

interface SidebarProps {
  isOpen: boolean;
  onHover: (isOpen: boolean) => void; // Define it as a function that accepts a boolean
}



const Sidebar: React.FC<SidebarProps> = ({ isOpen, onHover }) => {
  const [isHiringOpen, setIsHiringOpen] = useState(false);
  const [selectedSubItem, setSelectedSubItem] = useState<string | null>(null);

  const handleHiringClick = () => {
    setIsHiringOpen(!isHiringOpen);
  };

  const handleSubItemClick = (subItem: string) => {
    setSelectedSubItem(subItem);
  };
  const handleMouseEnter = () => {
    onHover(true);
  };

  const handleMouseLeave = () => {
    onHover(false);
  };

  return (
    <div
      className="sidebar"
      style={{
        backgroundColor: '#f5f5f5',
        width: isOpen ? '13.5rem' : '5rem', // Dynamic width on hover
        transition: 'width 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        overflowX: 'hidden',
        borderTopRightRadius: '20px',
        borderBottomRightRadius: '20px',
        zIndex: 1200,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >

<List>
        <Box sx={{ display: 'flex', justifyContent: 'spaceBetween', alignItems: 'center', gap: '1.9rem' }}>
          <img src={oliver} className='icons' alt="Oliver logo" width="55" height="46" />
          <Typography className='text-bar' variant="h6" gutterBottom>
            Oliver
          </Typography>
        </Box>

        {/* Dashboard */}
        <ListItem className='individual-tabs' component={RouterLink} to="/dashboard">
          <ListItemIcon>
            <img src={dashboardicon} className='icons' alt="dashboard logo" />
          </ListItemIcon>
          <span className='text-bar'>{isOpen && <ListItemText primary="Dashboard" color='black' />}</span>
        </ListItem>

        {/* Employee */}
        <ListItem className='individual-tabs' component={RouterLink} to="/employee">
          <ListItemIcon>
            <img src={Employee} className='icons' alt="Employee logo" />
          </ListItemIcon>
          <span className='text-bar'>{isOpen && <ListItemText primary="Employee" />}</span>
        </ListItem>

        {/* Hiring & Onboarding */}
        <ListItem className='individual-tabs' disablePadding>
          <ListItemButton onClick={handleHiringClick}>
            <ListItemIcon>
              <img src={hiring} className='icons' alt="hiring" />
            </ListItemIcon>
            <span className='text-bar'>{isOpen && <ListItemText primary="Hiring & Onboarding" />}</span>
            {isHiringOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
        </ListItem>

        <Collapse className='text-bar' in={isHiringOpen} timeout="auto" unmountOnExit>
          <List  className= "subfield" component="div" disablePadding >
            {/* Indent Request */}
            <ListItem
              type="Button"
              component={RouterLink}
              to="/indent"
              className={`nested-list-item ${selectedSubItem === 'indent' ? 'active' : ''}`}
              onClick={() => handleSubItemClick('Hiring & Onboarding')}
            >
              <ListItemIcon>
                <img src={indent} className='icons' alt="indent" />
              </ListItemIcon>
              <span className='text-bar'>
                <ListItemText primary="Indent Request" />
              </span>
            </ListItem>

            {/* Sourcing */}
            <ListItem
              type="Button"
              component={RouterLink}
              to="/sourcing"
              className={`nested-list-item ${selectedSubItem === 'sourcing' ? 'active' : ''}`}
              onClick={() => handleSubItemClick('sourcing')}
            >
              <ListItemIcon>
                <img src={sourcing} className='icons' alt="sourcing" />
              </ListItemIcon>
              <span className='text-bar'>
                <ListItemText primary="Sourcing" />
              </span>
            </ListItem>

            {/* Application Tracking */}
            <ListItem
              type="Button"
              component={RouterLink}
              to="/applicant-tracking"
              className={`nested-list-item ${selectedSubItem === 'applicant-tracking' ? 'active' : ''}`}
              onClick={() => handleSubItemClick('applicant-tracking')}
            >
              <ListItemIcon>
                <img src={Applicant} className='icons' alt="applicant" />
              </ListItemIcon>
              <span className='text-bar'>
                <ListItemText primary="Application Tracking" />
              </span>
            </ListItem>

            {/* Screening */}
            <ListItem
              type="Button"
              component={RouterLink}
              to="/screening"
              className={`nested-list-item ${selectedSubItem === 'screening' ? 'active' : ''}`}
              onClick={() => handleSubItemClick('screening')}
            >
              <ListItemIcon>
                <img src={screening} className='icons' alt="screening" />
              </ListItemIcon>
              <span className='text-bar'>
                <ListItemText primary="Screening" />
              </span>
            </ListItem>

            {/* Offer Management */}
            <ListItem
              type="Button"
              component={RouterLink}
              to="/offermanage"
              className={`nested-list-item ${selectedSubItem === 'offermanage' ? 'active' : ''}`}
              onClick={() => handleSubItemClick('offermanage')}
            >
              <ListItemIcon>
                <img src={offermange} className='icons' alt="offermanage" />
              </ListItemIcon>
              <span className='text-bar'>
                <ListItemText primary="Offer Manage" />
              </span>
            </ListItem>

            {/* Employee Onboarding */}
            <ListItem
              type="Button"
              component={RouterLink}
              to="/employee-onboarding"
              className={`nested-list-item ${selectedSubItem === 'employee-onboarding' ? 'active' : ''}`}
              onClick={() => handleSubItemClick('employee-onboarding')}
            >
              <ListItemIcon>
                <img src={EmpOnboard} className='icons' alt="Emponboard" />
              </ListItemIcon>
              <span className='text-bar'>
                <ListItemText primary="Employee Onboarding" />
              </span>
            </ListItem>

            {/* Employee Induction */}
            <ListItem
              type="Button"
              component={RouterLink}
              to="/employee-induction"
              className={`nested-list-item ${selectedSubItem === 'employee-induction' ? 'active' : ''}`}
              onClick={() => handleSubItemClick('employee-induction')}
            >
              <ListItemIcon>
                <img src={Empinduction} className='icons' alt="EmpInduction" />
              </ListItemIcon>
              <span className='text-bar'>
                <ListItemText primary="Employee Induction" />
              </span>
            </ListItem>
          </List>
        </Collapse>

        <ListItem className='individual-tabs'type="Button" component={RouterLink} to="/TimeAttendance">
          <ListItemIcon>
        <img src={time} className='icons' alt="time attendence"  />
          </ListItemIcon>
          <span className='text-bar'> {isOpen && <ListItemText primary="Time & Attendence" />}</span>
        </ListItem>

        {/* Leave Management */}
       

    <ListItem className='individual-tabs' type="Button" component={RouterLink} to="/LeaveManagement">
    <ListItemIcon>
    <img src={LeaveManagement} className='icons' alt="Leave Management"  />
    </ListItemIcon>
    <span className='text-bar'> {isOpen && <ListItemText primary="Leave Management" />} </span>

</ListItem>


       
        
        {/* Performance Management */}
  <ListItem className='individual-tabs'type="Button" component={RouterLink} to="/PerformanceManagement">
    <ListItemIcon>
    <img src={PerformanceManagement} className='icons' alt="Performance Management"  />
    </ListItemIcon>
    <span className='text-bar'>  {isOpen && <ListItemText primary="Performance Management" />}</span>
 
</ListItem>
       

        {/* Payroll */}
        <ListItem className='individual-tabs'type="Button" component={RouterLink} to="/payroll">
        <img src={payroll} className='icons' alt="Payroll "  />
    <ListItemIcon>
    
    </ListItemIcon>
    <span className='text-bar'> {isOpen && <ListItemText primary="Payroll" />}</span>
 
</ListItem>
     
        {/* Pay Slip */}
        <ListItem  className='individual-tabs'type="Button" component={RouterLink} to="/payslip">
          <ListItemIcon>
          <img src={payslip} className='icons' alt="Payslip "  />
          </ListItemIcon>
          <span className='text-bar'> {isOpen && <ListItemText primary="Pay Slip" />} </span>
        </ListItem>

        {/* Time Sheet */}
        <ListItem className='individual-tabs'type="Button" component={RouterLink} to="/timesheet">
          <ListItemIcon>
          <img src={ Timesheet} className='icons' alt="Timesheet"  />
          </ListItemIcon>
          <span className='text-bar'>{isOpen && <ListItemText primary="Time Sheet" />} </span>
        </ListItem>

        {/* TDS */}
        <ListItem className='individual-tabs'type="Button" component={RouterLink} to="/tds">
          <ListItemIcon>
          <img src={ TDS} className='icons' alt="TDS"  />
          </ListItemIcon>
          <span className='text-bar'>{isOpen && <ListItemText primary="TDS" />} </span>
        </ListItem>

        {/* Help */}
        <ListItem className='individual-tabs' type="Button" component={RouterLink} to="/help">
          <ListItemIcon>
          <img src={help} className='icons' alt="Help"  />
          </ListItemIcon>
          <span className='text-bar'>{isOpen && <ListItemText primary="Help" />}</span>
        </ListItem>

        {/* Logout */}
        <ListItem className='individual-tabs' type="Button" component={RouterLink} to="/logout">
          <ListItemIcon>
         <img src={logout}  alt="logout" className='icons' />
          </ListItemIcon>
          <span className='text-bar'> {isOpen && <ListItemText primary="Logout" />} </span>
        </ListItem>
      </List>
    </div>
  );
};

export default Sidebar;
