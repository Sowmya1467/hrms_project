
import React, { useState } from 'react';
import FilterListIcon from '@mui/icons-material/FilterList';
import '../App.css'
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';

import { Dialog, DialogActions, DialogContent, DialogTitle,Grid, Autocomplete} from '@mui/material';
import '../Component.css';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import {
  CardContent, Checkbox, 
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import LinkedInIcon from '@mui/icons-material/LinkedIn'; // LinkedIn icon
import WorkIcon from '@mui/icons-material/Work'; // Naukri icon (you can replace it with any other icon)
import { Search,  } from '@mui/icons-material';
import close from "../assets/close.svg"
import searchfield1 from "../assets/Searchfield1.svg";
import searchfield2 from "../assets/Serachfield2.svg";
import material from '../assets/materialdialog.svg';
import career from "../assets/career.svg";
import linkedin from "../assets/linkedin.svg";
import naukri from "../assets/naukari.svg";
import {
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  TextField,
  IconButton,
 
} from '@mui/material';
import { Card,  Button, Box, Typography } from '@mui/material';
import holder from "../assets/jobdetails.svg"
import InfoOutlined from '@mui/icons-material/InfoOutlined';

interface postingRequest {
  id: number;
  jobtitle: string;
  indentid: string;
  numberofopenings: string;
  value: string;
  postedIn: string[]; // Updated to an array of strings
}
interface Row {
  id: number; // Adjust according to your actual data structure
  name: string; // Adjust according to your actual data structure
}

interface IndentApproved extends Row {
  date: string; // Assuming date is a string; adjust type as needed
  indentId: string; // Adjust type as needed
  indentCreator: string;
  assignedHr: string;
  jobTitle: string;
  openings: string; // Assuming openings is a number
  deadline: string; // Adjust type as needed
  status: string; // Adjust type as needed
  progress: string; 
  Action: string;

}


interface IndentRequest {
  date: string;
  indentId: string;
  jobTitle: string;
  jobtype: string;
  openings: string;
  status: string;
  location: string;
  requestedBy: string;
  experience: string;
  assignedHr: string;
  deadline: string;
  priority: string;
  
}
interface IndentApproved{
  date: string;
  indentId: string;
  indentCreator: string;
  assignedHr: string;
  jobTitle: string;
  openings: string;
  deadline: string;
  status: string;
  progress: string;
  Action: string;
}



interface Row {
  // Define the properties of the row object here
  id: number; // example property
  name: string; // example property
  // Add other properties as needed
}

const handleEdit = (row: Row): void => {
  // Logic for editing the row
  console.log('Editing:', row);
};

const handleDelete = (row: Row): void => {
  // Logic for deleting the row
  console.log('Deleting:', row);
};


// Sample data for each tab
const indentRequestData: IndentRequest[] = [
  {
    date: '2024-09-01',
    indentId: 'ID001',
    jobTitle: 'Software Engineer',
    jobtype: 'Full-Time',
    openings: '02 Positions',
    status: 'Open',
    location: 'New York',
    requestedBy: 'John Doe',
    experience: '2-3 Years',
    assignedHr: 'Alice Smith',
    deadline: '2024-09-15',
    priority: 'High',
  },

{
  date: '2024-09-02',
  indentId: 'ID002',
  jobTitle: 'Frontend Developer',
  jobtype: 'Remote',
  openings: '07 Positions',
  status: 'Closed',
  location: 'San Francisco',
  requestedBy: 'Jane Roe',
  experience: '1-2 Years',
  assignedHr: 'David Wilson',
  deadline: '2024-09-20',
  priority: 'Low',
  
},
{
  date: '2024-09-03',
  indentId: 'ID003',
  jobTitle: 'Backend Developer',
  jobtype: 'Hybrid',
  openings: '03 Positions',
  status: 'Open',
  location: 'Los Angeles',
  requestedBy: 'Michael Clark',
  experience: '4-5 Years',
  assignedHr: 'Samantha Davis',
  deadline: '2024-09-18',
  priority: 'High',
},
{
  date: '2024-09-04',
  indentId: 'ID004',
  jobTitle: 'DevOps Engineer',
  jobtype: 'Full-Time',
  openings: '04 Positions',
  status: 'Open',
  location: 'Chicago',
  requestedBy: 'Sarah Johnson',
  experience: '3-4 Years',
  assignedHr: 'James Brown',
  deadline: '2024-09-25',
  priority: 'Low',
},
  // Add other indent request data entries as needed...
];

const IndentApprovedData : IndentApproved[]=  [
  {
    date: '2024-08-01',
    indentId: 'ID005',
    indentCreator: 'UX Designer',
    assignedHr: 'Revanth',
    jobTitle: 'UX Designer',
    openings: '03 Positions',
    deadline: '2024-10-01',
    status: 'Opened',
    progress: 'Hired',
    Action: 'yoo',
    id: 0,
    name: ''
  },
  {
    date: '2024-08-01',
    indentId: 'ID005',
    indentCreator: 'UX Designer',
    assignedHr: 'praveen',
    jobTitle: 'UX Designer',
    openings: '03 Positions',
    deadline: '2024-10-01',
    status: 'Closed',
    progress: 'Screening',
    Action: "yoo",
    id: 1,
    name: ''
  },

  {
    date: '2024-08-01',
    indentId: 'ID005',
    indentCreator: 'UX Designer',
    assignedHr: 'hrithik',
    jobTitle: 'UX Designer',
    openings: '03 Positions',
    deadline: '2024-10-01',
    status: 'Opened',
    progress: 'Sourcing',
    Action: "yoo",
    id: 2,
    name: ''
  },
  
];

const postingOptionsData: postingRequest[] = [
  { id: 1, jobtitle: 'UI/UX Designer', indentid: '98232', numberofopenings: '3',  value: 'high', postedIn: ['linkedin'] },
  { id: 2, jobtitle: 'UI/UX Designer', indentid: '98232', numberofopenings: '3', value: 'low', postedIn: ['naukri'] },
  { id: 3, jobtitle: 'UI/UX Designer', indentid: '98232', numberofopenings: '3',  value: 'mid', postedIn: ['linkedin', ] },
  { id: 4, jobtitle: 'UI/UX Designer', indentid: '98232', numberofopenings: '3', value: 'high', postedIn: ['linkedin'] },
  { id: 5, jobtitle: 'UI/UX Designer', indentid: '98232', numberofopenings: '3', value: 'low', postedIn: ['naukri'] },
  { id: 6, jobtitle: 'UI/UX Designer', indentid: '98232', numberofopenings: '3',  value: 'mid', postedIn: ['linkedin'] },
];

// Status Chips
const getStatusChip = (status: string) => {
  if (status === 'Open') {
    return <Chip label="Open" sx={{ backgroundColor: '#E6F5EE', color: '#069855', border: '  0.03125rem solid #069855' }} />;
  } else if (status === 'Closed') {
    return <Chip label="Closed" sx={{ backgroundColor: '#FFE3E3', color: '#FF0000', border: ' 0.03125rem solid #F00' }} />;
  } else {
    return <Chip label={status} sx={{ backgroundColor: 'gray', color: 'white' }} />;
  }
};

// Priority Chips
const getStatus = (priority: string) => {
  if (priority === 'High') {
    return <Chip label="High" sx={{ backgroundColor: '#E6F5EE', color: '#069855', border: '0.03125rem solid #069855' }} />;
  } else if (priority === 'Low') {
    return <Chip label="Low" sx={{ backgroundColor: '#FFE3E3', color: '#FF0000', border: '0.03125rem solid #F00' }} />;
  }
};

const sectab= (status: string) => {
  if (status === 'Opened' || status=== 'opened') {
    return <Chip label="Opened" sx={{ backgroundColor: '#fff',color: '#069855' }} />;
  } else if (status === 'Closed' || status === 'closed') {
    return <Chip label="Closed" sx={{ backgroundColor: '#fff', color: '#FF0000', }} />;
  } else {
    return <Chip label={status} sx={{ color: 'white'  }} />;
  }
};

  // Get border based on value
  const getBorderStyle = (value: string) => {
    switch (value) {
      case 'low': return '0.25rem solid #F00';
      case 'high': return '0.25rem solid #00DB4C';
      case 'mid': return '0.25rem solid #E6DB03';
      default: return '0.25rem solid #ccc';
    }
  };

  // Chip style based on value
  const getBorder = (value: string) => {
    if (value === 'low') {
      return <Chip label="Low" sx={{ backgroundColor: '#FFE3E3', color: '#FF0000', border: ' 0.03125rem solid #F00' }} />;
    } if (value === 'high') {
      return <Chip label="High" sx={{ backgroundColor: '#E6F5EE', color: '#069855', border: ' 0.03125rem solid #069855' }} />;
    }
    return <Chip label={value} sx={{ backgroundColor: '#FFFEE5', color: '#E6DB03', border: ' 0.03125rem solid #e6db03' }} />;
  };
// Job Type Chips


// Table Component for Indent Request
interface IndentTableProps {
  filteredData: IndentRequest[];
}
interface ApprovedTableProps {
  filterData:  IndentApproved[];
}

const IndentTable: React.FC<IndentTableProps> = ({ filteredData }) => {
  return (
    <TableContainer component={Paper} sx={{ maxWidth: '100%',overflow:'hidden' }}>
      <Table sx={{ width: '100%' }} aria-label="job table">
        <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
          <TableRow>
            <TableCell><Typography variant="subtitle1">Date</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Indent ID</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Job Title</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Job Type</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Location</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Requested By</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Experience</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Assigned HR</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">No of Openings</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Deadline</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Priority</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Status</Typography></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredData.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{row.date}</TableCell>
              <TableCell>{row.indentId}</TableCell>
              <TableCell>{row.jobTitle}</TableCell>
              <TableCell>{row.jobtype}</TableCell>
              <TableCell>{row.location}</TableCell>
              <TableCell>{row.requestedBy}</TableCell>
              <TableCell>{row.experience}</TableCell>
              <TableCell>{row.assignedHr}</TableCell>
              <TableCell>{row.openings}</TableCell>
              <TableCell>{row.deadline}</TableCell>
              <TableCell>{getStatus(row.priority)}</TableCell>
              <TableCell>{getStatusChip(row.status)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};



// Table Component for Indent Approved Data (different structure)
const IndentApprovedTable: React.FC<ApprovedTableProps> = ({filterData}) => {
  return (
    <TableContainer component={Paper} sx={{ maxWidth: '100%',overflow:'hidden' , padding:'5px'}}>
      <Table sx={{ width: '100%' }} aria-label="approved indent table">
        <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
          <TableRow>
            <TableCell><Typography variant="subtitle1">Date</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Indent ID</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Indent Creator</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Assigned HR</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Job Title</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Openings</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Deadline</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Status</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Progress</Typography></TableCell>
            <TableCell><Typography variant="subtitle1">Action</Typography></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filterData.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{row.date}</TableCell>
              <TableCell>{row.indentId}</TableCell>
              <TableCell>{row.indentCreator}</TableCell>
              <TableCell>{row.assignedHr}</TableCell>
              <TableCell>{row.jobTitle}</TableCell>
              <TableCell>{row.openings}</TableCell>
              <TableCell>{row.deadline}</TableCell>
              <TableCell>{sectab(row.status)}</TableCell>
              <TableCell sx={{ backgroundColor: '#E6F5EE', color: '#069855', borderRadius:'0.4rem', padding:'0.4rem' , display: 'flex' , justifyContent:'center' , marginTop:'2.4rem' }}>{row.progress }</TableCell>
             
              <TableCell >
                <IconButton>
                <InfoOutlined sx={{color: '#069855' }} />
                
              <IconButton onClick={() => handleEdit(row)} aria-label="edit">
                  <EditIcon sx={{ color: '#534FEB' }} />
              
                <IconButton onClick={() => handleDelete(row)} aria-label="delete">
                  <DeleteIcon sx={{ color: '#ff0000' }} />
                </IconButton>
                </IconButton>
                </IconButton> 
          </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
 // Handles tab selection

const Postingjobdata: React.FC = () => {
  // Move the state declaration before using it
  const [showAll, setShowAll] = useState<boolean>(false);
  const displayedOptions = showAll ? postingOptionsData : postingOptionsData.slice(0, 3);
  
  const [checkedState, setCheckedState] = useState<{ [key: number]: boolean }>({});

  // Handle checkbox change
  const handleCheckboxChange = (id: number): void => {
    setCheckedState((prevState) => ({
      ...prevState,
      [id]: !prevState[id], // Toggle the checked state for the specific card
    }));
  };

  // Handle show all cards toggle
  const handleViewAll = () => {
    setShowAll(!showAll);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', marginRight: '2rem' , }}>
      {/* "View All" button above the cards */}
      <Box sx={{ marginBottom: '1rem', display: 'flex', justifyContent: 'flex-end', }}>
        <Button onClick={handleViewAll} sx={{ borderRadius: '0.5rem' }}>
          {showAll ? 'View Less' : 'View All'}
        </Button>
      </Box>

      <Box sx={{ display: 'flex', direction: 'row', flexWrap: 'wrap', gap: '1rem' ,lineHeight: '20.4px'}}>
        {displayedOptions.map((option) => (
          <Card
            key={option.id}
            sx={{
              width: '15rem',
              backgroundColor: '#ffff',
              padding: 0.8,
              position: 'relative',
              borderLeft: getBorderStyle(option.value),
              borderRadius: '1rem',
            
            }}
          >
          <CardContent>
  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
    <Checkbox
      checked={!!checkedState[option.id]}
      onChange={() => handleCheckboxChange(option.id)}
      inputProps={{ 'aria-label': 'controlled' }}
    />
    <Box sx={{ display: 'flex', gap: '1rem', marginTop: '0.8rem' }}>
      <Typography
        variant="h6"
        sx={{
          fontSize: '16px',
          whiteSpace: 'nowrap',       // Prevent wrapping
          overflow: 'hidden',         // Hide overflow text
          textOverflow: 'ellipsis',   // Show ellipsis for long text
          maxWidth: '200px'           // Set a max width (adjust based on your layout)
        }}
      >
        {option.jobtitle}
      </Typography>
      {getBorder(option.value)}
      <MoreVertIcon />
    </Box>
  </Box>
  <Typography variant="body2">Indent Id: {option.indentid}</Typography>
  <Typography variant="body2" color="text.secondary">No Of Openings: {option.numberofopenings}</Typography>
  <Box sx={{ display: 'flex', gap: '0.7rem' }}>
    <Typography variant="body2"> Posted In:</Typography>
    {option.postedIn.includes('linkedin') && <LinkedInIcon color="primary" />}
    {option.postedIn.includes('naukri') && <WorkIcon color="primary" />}
  </Box>

  <Button
    sx={{
      height: '2rem',
     
      display: 'Grid',
 
      fontSize: '10px',
      backgroundColor: '#fff',
      color: '#534feb',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      paddingLeft:'118px',
    }}
    
  >
    Edit Post Options
  </Button>
</CardContent>

          </Card>
        ))}
      </Box>
    </Box>
  );
};

// Main Component with Tabs and Search
const Indent: React.FC = () => {

 

// Handle tab change


// Handle checkbox change
  

  
  const [formData, setFormData] = useState({
    projectName: '',
    domain: '',
    jobTitle: '',
    jobType: '',
    priority: '',
    expirationDate: '',
    jobTypeFinal: '',
    location: '',
    indentType: '', 
    Name:'',
    Designation:'',
    salary:'',
    Negotiation:'',
    HrName:'',
    RequestBy:'',
    Email:'',
    ContactNo:'',
    Postingdate:'',
    Closingdate:'', 
    HighestQualification:'',
    Experience:'',
    Availability:'',
    PayGrade:'',
  });
  
  const skillOptions = ['Java', 'Testing', 'Frontend', 'Backend', 'Full stack'];
  
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  
    const handleAddSkill = (_event: React.SyntheticEvent, newValue: string[]) => {
      setSelectedSkills(newValue);
    };
  
    const handleAddPredefinedSkill = (skill: string) => {
      if (!selectedSkills.includes(skill)) {
        setSelectedSkills((prevSkills) => [...prevSkills, skill]);
      }
    };
    const [open, setOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const [showForm, setShowForm] = useState(false); // state to show/hide form fields for indent type
  
    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = event.target;
      setFormData((prevData) => ({ ...prevData, [name]: value }));
  
      if (name === "indentType") {
        setShowForm(value === 'new' || value === 'replacement'); // show form when indentType is "new" or "replacement"
      }
    };
  
    const handleOpen = () => {
      setOpen(true);
    };
  
    const handleClose = () => {
      setOpen(false);
    };
  
    const handleTabChanged = (_event: React.SyntheticEvent, newValue: number) => {
      setActiveTab(newValue);
    };
  
    const handleNext = () => {
      if (activeTab < 3) {
        setActiveTab((prev) => prev + 1);
      }
    };
  
    const handleBack = () => {
      if (activeTab > 0) {
        setActiveTab((prev) => prev - 1);
      }
    };



  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Handle search input change
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  // Filter the data based on the search term for indent request data
  const filteredData = indentRequestData.filter((row) => {
    return (
      row.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.indentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const filterData = IndentApprovedData.filter((row) => {
    return (
      row.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.indentId.toLowerCase().includes(searchTerm.toLowerCase()) 
  
    );
  });

  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs());


  const renderIndentTypeFields = () => {
    if (formData.indentType === 'new') {
      return (
       
          <div>
            <div className='text-data'>
            <p>Job Details</p>
            <small className='fade'>A job title must describe one only</small>
            </div>
            <div className="tab-content">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="projectName">Project Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    id="projectName"
                    name="projectName"
                    placeholder="e.g. 'Eagle Yard'"
                    value={formData.projectName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="domain">Domain</label>
                  <input
                    type="text"
                    className="form-control"
                    id="domain"
                    name="domain"
                    placeholder="e.g. 'UI Developer'"
                    value={formData.domain}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="jobTitle">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    id="jobTitle"
                    name="jobTitle"
                    placeholder="e.g. 'UI Developer'"
                    value={formData.jobTitle}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="jobType">Job Type</label>
                  <select
                    className="form-control"
                    id="jobType"
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                  >
                    <option value="">Select Job Type</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="priority">Priority</label>
                  <select
                    className="form-control"
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="">Select Priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="expirationDate">Expiration Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="expirationDate"
                    name="expirationDate"
                    value={formData.expirationDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="jobTypeFinal">Priority</label>
                  <select
                    className="form-control"
                    id="jobTypeFinal"
                    name="jobTypeFinal"
                    value={formData.jobTypeFinal}
                    onChange={handleChange}
                  >
                    <option value="">Select Priority</option>
                    <option value="Full Time">High</option>
                    <option value="Part Time">Low</option>
                    <option value="Contract">Medium</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    id="location"
                    name="location"
                    placeholder="e.g. 'New York'"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>
        
      );
    } else if (formData.indentType === 'replacement') {
      return (
        <div className="form-section">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="Name"
                placeholder="e.g. 'Praveen'"
                value={formData.Name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="Designation">Designation*</label>
              <input
                type="text"
                className="form-control"
                id="Designation"
                name="Designation"
                placeholder="e.g. 'UI/UX Designer'"
                value={formData.Designation}
                onChange={handleChange}
                required
              />
            </div>
            <div className='additional'>
           <small>project field is added</small>
          </div>
          </div>
         
          <div className='text-data'>
          <p>Job details</p>
            <small className='fade'> A job title must describe one possible only</small>
          </div>

          <div className="tab-content">
              <div className="form-row">
             
                <div className="form-group">
                  <label htmlFor="domain">Domain</label>
                  <input
                    type="text"
                    className="form-control"
                    id="domain"
                    name="domain"
                    placeholder="e.g. 'UI Developer'"
                    value={formData.domain}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="jobTitle">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    id="jobTitle"
                    name="jobTitle"
                    placeholder="e.g. 'UI Developer'"
                    value={formData.jobTitle}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
               
                <div className="form-group">
                  <label htmlFor="jobType">Job Type</label>
                  <select
                    className="form-control"
                    id="jobType"
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                  >
                    <option value="">Select Job Type</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="priority">Priority</label>
                  <select
                    className="form-control"
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="">Select Priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
               
                <div className="form-group">
                  <label htmlFor="expirationDate">Expiration Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="expirationDate"
                    name="expirationDate"
                    value={formData.expirationDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="jobTypeFinal">Job Type</label>
                  <select
                    className="form-control"
                    id="jobTypeFinal"
                    name="jobTypeFinal"
                    value={formData.jobTypeFinal}
                    onChange={handleChange}
                  >
                    <option value="">Select Job Type</option>
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
               
                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    id="location"
                    name="location"
                    placeholder="e.g. 'New York'"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
        </div>
      );
    }
    return null;
  };

  const renderTabContent = (tabIndex: number) => {
    switch (tabIndex) {
      case 0:
        return (
          <div className='text'>
            <div className='filled'>
            <div className='data'>
              <p> Requistion</p>
              <small className='fade'>A job title must describe one only</small>
              </div>
              <div className="form">
                <input
                  type="text"
                  className="form-control"
                  id="indentTitle"
                  placeholder="e.g. 'Indent Title'"
                  onChange={handleChange}
                  required
                />
              </div>
              </div>
           

            <div className="indent-type">
              <label htmlFor="indentType">Indent Type:</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="indentType"
                    value="new"
                    onChange={handleChange}
                  />
                  New
                </label>
                <label>
                  <input
                    type="radio"
                    name="indentType"
                    value="replacement"
                    onChange={handleChange}
                  />
                  Replacement
                </label>
              </div>
            </div>

            {/* Conditionally render form fields for New or Replacement */}
            {showForm && renderIndentTypeFields()}

            
          </div>
        );
      case 1:
        return (      
    <Box >
                 <div className="form-row">
                 <div className="form-group">
                  <label htmlFor="HighestQualification">Highest Qualification</label>
                  <select
                    className="form-control"
                    id="HighestQualification"
                    name="HighestQualification"
                    value={formData.HighestQualification}
                    onChange={handleChange}
                  >
                    <option value="">Select Qualification</option>
                    <option value="1">Degree</option>
                    <option value="2">B Tech</option>
                    <option value="3">Master's</option>
                   
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="jobType">Experience</label>
                  <select
                    className="form-control"
                    id="Experience"
                    name="Experience"
                    value={formData.Experience}
                    onChange={handleChange}
                  >
                    <option value="">0 Yrs</option>
                    <option value="1">6 Months to 1 Yr</option>
                    <option value="2">2-5 Yrs</option>
                    <option value="3">5-10 Yrs</option>
                  
                  </select>
                </div>
                </div>
                <div className="form-row">
                 <div className="form-group">
                  <label htmlFor="HighestQualification">Availability</label>
                  <select
                    className="form-control"
                    id="Availability"
                    name="Availability"
                    value={formData.Availability}
                    onChange={handleChange}
                  >
                    <option value="">Select Qualification</option>
                    <option value="1">Degree</option>
                    <option value="2">B Tech</option>
                    <option value="3">Master's</option>
                   
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="jobType">Pay Grade</label>
                  <select
                    className="form-control"
                    id="PayGrade "
                    name="PayGrade"
                    value={formData.PayGrade}
                    onChange={handleChange}
                    
                  >
                    <option value="">Junior level</option>
                    <option value="1">Mid Level</option>
                    <option value="2">Senior Level</option>
                  
                  
                  </select>
                </div>
                </div>

        <Grid container spacing={2} sx={{marginLeft:'17px'}}>
            
          <Typography variant="h6" component="label" gutterBottom>
             Skills :
            </Typography>
           

      <Grid item xs={10}>
       {/* Autocomplete for Adding Skills */}
      <Autocomplete
          multiple
         freeSolo
      options={skillOptions}
      value={selectedSkills}
      onChange={handleAddSkill}
      renderTags={(value: string[], getTagProps) =>
        value.map((option: string, index: number) => (
          <Chip
            variant="outlined"
            label={option}
            {...getTagProps({ index })}
          />
        ))
      }
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          label="Type Here..."
          placeholder="Add a skill"
        />
      )}
    />
  </Grid>
  
  <Grid item xs={10}>
    <Box sx={{display: 'flex', justifyContent: 'flex-end',  }} mt={2}>
      {skillOptions.map((skill) => (
        <Button
          key={skill}
          variant="outlined"
          sx={{ mx: 1 , background: '#534FEB', color:'#ffff'}}
          onClick={() => handleAddPredefinedSkill(skill)}
        >
          {skill} +
        </Button>
         ))}
       </Box>
      </Grid>
       </Grid>

 </Box>
  
          ); 
          case 2:
        return (
          <div className='Tab-section'>
            <div className='main-part'>
              <big>Budgetting</big> <br/>
              <small className='fade'>A Job title must describe one possible only</small>
            </div>
          <div className="form-section">
            <div className="form-row">
            <div className="form-group">
                    <label htmlFor="domain">Salary CTC </label>
                    <input
                      type="text"
                      className="form-control"
                      id="Salary"
                      name="Salary"
                      placeholder=" Sharukh"
                      value={formData.salary}
                      onChange={handleChange}
                    />
                  </div>
              <div className="form-group">
                <label htmlFor="Salary">Navigation</label>
                <select
                      className="form-control"
                      id="Negotiation"
                      name="Negotiation"
                      value={formData.Negotiation}
                      onChange={handleChange}
                    >
                      <option value="">Yes</option>
                      <option value="1">No </option>
                
                </select>
              </div>
             
            </div>
           
            <div className='main-part'>
            <p>Assigned To.. <br/>
              <small className='fade'> A job title must describe one possible only</small></p>
            </div>
  
           
                <div className="form-row">
               
                  <div className="form-group">
                    <label htmlFor="domain">HR Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="Hr Name"
                      name="HrName"
                      placeholder=" Sharukh"
                      value={formData.HrName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="jobTitle">Requested By</label>
                    <select
                      className="form-control"
                      id="request"
                      name="RequestBy"
                      value={formData.RequestBy}
                      onChange={handleChange}
                    >
                      
                      <option value="1">Hariteja , Team Lead </option>
                      <option value="2">Santosh , Team Lead </option>
                      <option value="3">Shekhar, Manager </option>
                
                </select>
                  </div>
                </div>
               
                <div className="form-row">
                 
                  <div className="form-group">
                    <label htmlFor="expirationDate">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="Email"
                      name="Email"
                      placeholder='Praveen1467@gmail.com'
                      value={formData.Email}
                      onChange={handleChange}
                    />
                  </div>
                   
                  <div className="form-group">
                    <label htmlFor="expirationDate">Contact Number</label>
                    <input
                      type="number"
                      className="form-control"
                      id="ContactNo"
                      name="ContactNo"
                       placeholder='91+ 7878654381'
                      value={formData.ContactNo}
                      onChange={handleChange}
                    />
                </div>
                </div>
                <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expirationDate">Posting Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="Postingdate"
                    name="Postingdate"
                    value={formData.Postingdate}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="expirationDate">Closing Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="Closingdate"
                    name="Closingdate"
                    value={formData.Closingdate}
                    onChange={handleChange}
                  />
                </div>
                  </div>
              </div>
          </div>
         
        );
      
      case 3:
        return <Box>Tab 4: OKR's Job Description</Box>;
      default:
        return null;
    }
  };


  // Function to handle date change
  const handleDateChange = (newDate: Dayjs | null) => {
    setSelectedDate(newDate);
  };

  const [dialogOpen, setDialogOpen] = useState(false);

  const handleOpenDialog = () => {
    setDialogOpen(true); // Open the dialog when the "Post Job" button is clicked
  };

  const handleCloseDialog = () => {
    setDialogOpen(false); // Close dialog without submitting
  };

  const [linkedinChecked, setLinkedinChecked] = useState(false);
    const [naukriChecked, setNaukriChecked] = useState(false);
    const [careerPortalChecked, setCareerPortalChecked] = useState(false);
    const [internalPostingChecked, setInternalPostingChecked] = useState(false);

  const handleSubmit = () => {
    // Submit form logic here
    console.log('Form submitted');
    handleCloseDialog();
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* Search Field */}
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 2, gap: 100, marginTop: '2rem' }}>
        <Box sx={{ display: 'flex', gap: 3, borderRadius: '4rem' }}>
          <TextField
            placeholder="Search by Job Title and Indent ID"
            variant="outlined"
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <Button
            variant="outlined"
            sx={{ borderRadius: '0.5345rem', height: '3.4rem', color: '#000', border: '0.107 rem solid #adb5bd' }}
          >
            Filter
            <FilterListIcon />
          </Button>
        </Box>
  
        <Box sx={{ display: 'flex', gap: 3 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              sx={{ borderRadius: '10px' }}
              value={selectedDate}
              onChange={handleDateChange}
              slotProps={{ textField: { fullWidth: true } }} // For a full-width input field
            />
          </LocalizationProvider>
  
          {/* Conditionally render buttons based on the selectedTab */}
          {selectedTab === 0 && (
            <Button variant="contained"  onClick={handleOpen} sx={{ borderRadius: '0.5345rem', height: '2.4rem', fontsize:'0.325 rem', marginTop: '9px', alignContent: 'center' , whiteSpace:'nowrap' ,overflow:'hidden',textOverflow: 'ellipsis', }}>
              requistion

            </Button>
          )}
            
          {selectedTab === 1 && (
            <Button variant="contained" sx={{ borderRadius: '0.5345rem', height: '2.4rem' ,fontsize:'0.325 rem', marginTop: '9px', alignContent: 'center'}}>
              Indent
            </Button>
          )}
          {selectedTab === 2 && (
            <Button variant="contained" onClick={handleOpenDialog} sx={{ borderRadius: '0.5345rem', height: '2.4rem',fontsize:'0.325 rem', marginTop: '9px', alignContent: 'center',whiteSpace:'nowrap' ,overflow:'hidden',textOverflow: 'ellipsis' }}>
              Post Job
            </Button>
          )}
        </Box>
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md"
       PaperProps={{
          style: {
            borderRadius: '8px',
            boxShadow: '0px 24px 187.5px -39.75px rgba(83, 79, 235, 0.20) inset',
            border:' 8.25px solid #FFF ',
            background: '#FFF',
            overflow: 'visible', // Allow overflow to make sure the close icon is visible
           
          },
        }} >
        
        <DialogTitle>
        <Box display="flex" alignItems="center">
       <img
        src={material}  // Use your imported material icon path
       alt="Material Icon"
         style={{
           marginRight: '8px', // Space between icon and text
            width: '24px',  // Adjust icon size as needed
            height: '24px',
            borderRadius:'8px',
            border: '1px solid var(--active-color, rgba(83, 79, 235, 0.10))',
            padding : '16px'
         }}
    />
    <Box>
      <Typography variant="h6" color="primary" sx={{ lineHeight: 1.2 }}>
        Add Requisition
      </Typography>
      <Typography variant="subtitle2" sx={{ fontWeight: 30, color: '#777', fontSize: '0.775rem' }}>
        A Job Details as Required Fields
      </Typography>
    </Box>
  </Box>
</DialogTitle>


<Box
  sx={{
    width: '807px',
    height: '3.375rem',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    background: '#EEF3F5',
    color: 'rgba(170, 174, 177, 0.80)',
    borderRadius: '6px 0px 0px 6px',
  }}
>
  <Tabs
    value={activeTab}
    onChange={handleTabChanged}
    centered
    sx={{
      '.MuiTabs-indicator': {
        display: 'none', // Remove the default underline indicator
      },
      '.MuiTab-root': {
        fontWeight: 'bold',
        color: '#AAAEB1', // Default tab text color
        '&:hover': {
          backgroundColor: '#543feb', // Background color on hover
          color: '#fff', // Text color on hover
        },
        '& svg': {
          color: '#AAAEB1', // Default icon color
        },
      
      },
      '.Mui-selected': {
        backgroundColor: '#543feb', // Selected tab background color
        borderRadius: '6px 0px 0px 6px',
        color: '#fff', // Selected tab text color
        '& svg': {
          color: '#fff', // Selected tab icon color
        },
      },
    }}
  >
    <Tab
      icon={<img src={holder} alt="Job Details" style={{ width: '20px', marginRight: '8px' }} />}
      iconPosition="start"
      label="Job Details"
    />
    <Tab
      icon={<img src={holder} alt="Job Requirements" style={{ width: '20px', marginRight: '8px' }} />}
      iconPosition="start"
      label="Job Requirements"
    />
    <Tab
      icon={<img src={holder} alt="Budgeting" style={{ width: '20px', marginRight: '8px' }} />}
      iconPosition="start"
      label="Budgeting"
    />
    <Tab
      icon={<img src={holder} alt="OKR's Job Description" style={{ width: '20px', marginRight: '8px' }} />}
      iconPosition="start"
      label="OKR's Job Description"
    />
  </Tabs>
</Box>




  <DialogContent>{renderTabContent(activeTab)}</DialogContent>
  <DialogActions>
  <Button onClick={handleBack} disabled={activeTab === 0} startIcon={<ArrowBackIcon />}>
    Back
  </Button>
  {activeTab === 3 ? (
    <Button onClick={handleSubmit} variant="contained" color="primary" endIcon={<ArrowForwardIcon />}>
      Submit
    </Button>
  ) : (
  <Button
  onClick={handleNext}
  variant="contained"
  sx={{
    backgroundColor: '#543feb', // Set your custom color
    color: 'white', // Set text color for contrast
    '&:hover': {
      backgroundColor: '#4b35d1', // Optional: Darken the color on hover
    },
  }}
  endIcon={<ArrowForwardIcon />}
>
  Next
</Button>

  )}
</DialogActions>

      </Dialog>
     
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        PaperProps={{
          style: {
            borderRadius: '8px',
            boxShadow: '0px 24px 187.5px -39.75px rgba(83, 79, 235, 0.20) inset',
            border:' 8.25px solid #FFF ',
            background: '#FFF',
            overflow: 'visible', // Allow overflow to make sure the close icon is visible
            
          },
        }}
      >
        <Box
          component="img"
          src={close} // Replace with your actual SVG path
          alt="Close"
          onClick={handleCloseDialog}
          sx={{
            position: 'absolute',
            top: '-12px',  // Move it higher outside the dialog
            right: '-15px', // Adjust the right position to make it outside the dialog
            cursor: 'pointer',
            width: '30px',  // Adjust size accordingly
            height: '30px',
          }}
        />
        <DialogTitle>
          <Box display="flex" alignItems="center">
            <img
              src={material} // Replace with your actual SVG path
              alt="Material Icon"
              style={{
                marginRight: '8px',
                border: '1px solid rgba(83, 79, 235, 0.10)',
              }}
            />
            <Box>
              <Typography variant="h6" color="primary" sx={{ lineHeight: 1 }}>
               Posting Options
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 100 }}>
                Which Platform You Need To Post
              </Typography>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {/* Custom Upload Resume */}
          
          <Box display="flex" alignItems="center" mb={2}>
    <Typography sx={{ mr: 2 }}>Requisition ID <span style={{ color: 'red' }}>*</span></Typography>
      <TextField placeholder="UI/UX Designer" fullWidth margin="dense" />
</Box>



       
          {/* Form Fields */}
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography>Job Title<span style={{ color: 'red' }}>*</span></Typography>
              <TextField placeholder='UI/UX Designer ' fullWidth margin="dense" />
            </Grid>
            <Grid item xs={6}>
              <Typography>Dead Line<span style={{ color: 'red' }}>*</span></Typography>
              <TextField placeholder='28/4/24' fullWidth margin="dense" />
            </Grid>
          </Grid>

          {/* Email and Contact Number */}
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography>Number of posts <span style={{ color: 'red' }}>*</span></Typography>
              <TextField placeholder='04' fullWidth margin="dense" />
            </Grid>
            <Grid item xs={6}>
              <Typography>Priority<span style={{ color: 'red' }}>*</span></Typography>
              <TextField placeholder='High' fullWidth margin="dense" />
            </Grid>
          </Grid>

          {/* Other fields like Experience, Job Title, etc. */}
          {/* Add the remaining form fields similarly */}

    <Box sx={{ width: '100%' , marginTop: '24px' }}>
      {/* Search Field */}
      <Box sx={{ marginBottom: '16px' }}>
        <TextField
          variant="outlined"
          placeholder="Search by ID"
          fullWidth
          sx={{
            borderRadius: '12px',
            border: '1px solid rgba(0, 0, 0, 0.20)',
            '& .MuiOutlinedInput-root': { borderRadius: '12px' },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton>
                  <img src={searchfield1} alt="Searchfield1 Icon" />
                  <IconButton>
                    <img src={searchfield2} alt="Searchfield2 Icon" />
                  </IconButton>
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* First row of checkboxes */}
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Card variant="outlined" sx={{ width: '90%', height: '70%' ,padding: '8px' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Checkbox
                  checked={linkedinChecked}
                  onChange={(e) => setLinkedinChecked(e.target.checked)}
                  color="primary"
                />
                <img src={linkedin} alt="LinkedIn" height={20} width={20} />
                <Typography variant="h6" sx={{ fontSize: '0.875rem', ml: 1 }}>LinkedIn</Typography>
              </Box>
              <Typography variant="caption" sx={{ display: 'block', marginTop: '4px', fontSize: '0.75rem' }}>
                In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card variant="outlined" sx={{ width: '90%',height: '70%' , padding: '8px' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Checkbox
                  checked={naukriChecked}
                  onChange={(e) => setNaukriChecked(e.target.checked)}
                  color="primary"
                />
                <img src={naukri} alt="Naukri" height={20} width={20} />
                <Typography variant="h6" sx={{ fontSize: '0.875rem', ml: 1 }}>Naukri</Typography>
              </Box>
              <Typography variant="caption" sx={{ display: 'block', marginTop: '4px', fontSize: '0.75rem' }}>
                In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Second row of checkboxes */}
      <Grid container spacing={2} sx={{ marginTop: '8px' }}>
        <Grid item xs={12} sm={6}>
          <Card variant="outlined" sx={{ width: '90%',height: '70%' , padding: '8px' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Checkbox
                  checked={careerPortalChecked}
                  onChange={(e) => setCareerPortalChecked(e.target.checked)}
                  color="primary"
                />
                <img src={career} alt="Career Portal" height={20} width={20} />
                <Typography variant="h6" sx={{ fontSize: '0.875rem', ml: 1 }}>Career Portal</Typography>
              </Box>
              <Typography variant="caption" sx={{ display: 'block', marginTop: '2px', fontSize: '0.75rem' }}>
                In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card variant="outlined" sx={{ width: '90%', padding: '8px', height: '70%' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Checkbox
                  checked={internalPostingChecked}
                  onChange={(e) => setInternalPostingChecked(e.target.checked)}
                  color="primary"
                />
                <img src={career} alt="Internal Posting" height={20} width={20} />
                <Typography variant="h6" sx={{ fontSize: '0.875rem', ml: 1 }}>Internal Posting</Typography>
              </Box>
              <Typography variant="caption" sx={{ display: 'block', marginTop: '2px', fontSize: '0.75rem' }}>
                In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>

        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDialog} variant="outlined" sx={{ padding: '7.5px 24px', color: '#534feb', borderRadius: '12px' }}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} variant="contained" sx={{ padding: '7.5px 24px', background: '#534FEB', color: '#ffff', borderRadius: '12px' }} color="primary">
            Post A Job
          </Button>
        </DialogActions>
      </Dialog>
  
      {/* Tabs */}
      <Box sx={{ display: 'flex', }}>
        <Tabs
          value={selectedTab}
          onChange={handleTabChange}
          centered
          TabIndicatorProps={{
            style: {
              backgroundColor: '#000',
              height: '0.1875 rem',
            },
          }}
        >
          <Tab label="Indent Request" />
          <Tab label="Indent Approved" />
          <Tab label="Posting Options" />
        </Tabs>
      </Box>
  
      {/* Tab Panels */}
      <Box sx={{ my: 4 }}>
        {selectedTab === 0 && <IndentTable filteredData={filteredData} />}
        {selectedTab === 1 && <IndentApprovedTable filterData={filterData} />}
        {selectedTab === 2 && <Postingjobdata />}
        {/* Add more content for the third tab if needed */}
      </Box>
    </Box>
  );
  
};

export default Indent;