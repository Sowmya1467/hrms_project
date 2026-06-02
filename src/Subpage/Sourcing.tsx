import { keyframes } from '@mui/system';
import React, { useState, useRef } from 'react';
import material from "../assets/materialdialog.svg";
import searchfield1 from "../assets/Searchfield1.svg";
import searchfield2 from "../assets/Serachfield2.svg";
import linkedin from '../assets/linkedin.svg';
import naukri from '../assets/naukari.svg';
import dashboard from '../assets/SidebarSvg/Dashboardicon.svg';
import indeed from '../assets/indent.svg';
import {
  TextField, Button,  InputAdornment,
  Table, TableBody, TableCell, TableHead, TableRow, Paper, Chip, Grid, Box, IconButton, Typography, 
} from '@mui/material';
import { Search,  } from '@mui/icons-material';
import eye from "../assets/action.svg"
import calender from "../assets/calender.svg";
import close from "../assets/close.svg"
import {Dialog, DialogActions, DialogContent, DialogTitle,Drawer} from '@mui/material';
import cloud from "../images/add applicant photo.png"
import {  Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'; // For dropdown icon
import profile from "../assets/user.svg"
import CloseIcon from '@mui/icons-material/Close'; // Icon for closing drawer
import dp from "../images/dp profile.png";
import dp1 from "../images/dp1 profile.png";
import dp2 from "../images/dp2 profile image.png";

interface ApplicantData {
  image:string;
  date: Date;
  id: number;
  name: string;
  position: string;
  source: string;
  expectedCtc: string;
  experience: string;
  education: string;
  availability: string;
  resume: string;
  email: string;
  ContactNumber: string;
  gender : string;
  address: string;
  city : string;
  state  : string;
  pincode: number;
  jobtitle: string;
  domain: string;
  jobtype: string;
  expectedctc: string;
  prefjobloc : string;
  specialization:string;
  university: string;
  prevcgpa: string;
  internship: string;
  Prevexp : string;
  curjobtitle: string;
  curcompany: string;
  joblevel: string;
  location:string;
  currentctc: string;
  summary: string;
  softskills: string;
  Technicalskills: string;
 

}

const applicants: ApplicantData[] = [
  { date: new Date(2024, 1, 13), id: 9812, name: 'Amarendra', position: 'Business Analyst', image:dp, source: 'LinkedIn', expectedCtc: '20 LPA', experience: '5 years', education: 'MBA', availability: 'Immediate', resume: 'Resume_Amarendra.pdf' , email: 'amarendera2312@gmail.com' , ContactNumber: '91+ 78767 34342', gender: 'Male' , address: 'Gachibowli' , city : 'Hyderabad' , state : 'Telangana' , pincode : 530002,
    jobtitle: 'UI/UX Designer',
    domain: 'IT',
    jobtype: 'FullTime',
    expectedctc: '12LPA',
    prefjobloc : 'chennai',
    specialization: 'Finance',
    university: 'Veltech University',
    prevcgpa: '8.98',
    internship: '@Accenture',
    Prevexp : 'Fresher',
    curjobtitle: 'UI/UX designer',
    curcompany: 'Accenture',
    joblevel: 'Experienced level',
    location: 'Hyderabad',
    currentctc: '25LPA',
    summary: 'Immediate Joiner',
    softskills: 'Fluent in English',
    Technicalskills: 'HTML ,CSS,JS, React TS',
  },

  { date: new Date(2024, 1, 13), id: 9813, name: 'Jennifer Summers', position: 'Business Analyst', image : dp1 , source: 'Indeed', expectedCtc: '18 LPA', experience: '3 years', education: 'BBA', availability: '2 Weeks', resume: 'Resume_Jennifer.pdf', email: 'amarendera2312@gmail.com',ContactNumber: '91+ 8919970345' , gender: 'Male', address: 'Gachibowli' , city : 'Hyderabad' , state : 'Telangana' , pincode : 530065,  jobtitle: 'UI/UX Designer',
    domain: 'IT',
    jobtype: 'FullTime',
    expectedctc: '12LPA',
    prefjobloc : 'chennai',
    specialization: 'Finance',
    university: 'Veltech University',
    prevcgpa: '8.98',
    internship: '@Informatica',
    Prevexp : 'Experienced',
    curjobtitle: 'UI/UX designer',
    curcompany: 'Accenture',
    joblevel: 'Experienced level',
    location: 'Hyderabad',
    currentctc: '25LPA',
    summary: 'Immediate Joiner',
    softskills: 'Fluent in English',
    Technicalskills: 'HTML ,CSS,JS, React TS',
  },
  { date: new Date(2024, 1, 13), id: 9814, name: 'Mr. Justin Richard', position: 'Business Analyst',image : dp2, source: 'LinkedIn', expectedCtc: '22 LPA', experience: '6 years', education: 'MBA', availability: '1 Month', resume: 'Resume_Justin.pdf', email: 'amarendera2312@gmail.com',ContactNumber: '91+ 9247245452' , gender: 'Female', address: 'Gachibowli ' , city : 'Hyderabad' , state : 'Telangana' , pincode : 534205, jobtitle: 'UI/UX Designer',
    domain: 'IT',
    jobtype: 'FullTime',
    expectedctc: '12LPA',
    prefjobloc : 'chennai',
    specialization: 'Finance',
    university: 'Veltech University',
    prevcgpa: '8.98',
    internship: '@infosys',
    Prevexp : 'Experienced',
    curjobtitle: 'UI/UX designer',
    curcompany: 'Accenture',
    joblevel: 'Experienced level',
    location: 'Hyderabad',
    currentctc: '25LPA',
    summary: 'Immediate Joiner',
    softskills: 'Fluent in English',
    Technicalskills: 'HTML ,CSS,JS, React TS',

  },
  // { date: new Date(2024, 1, 13), id: 9815, name: 'Nicholas Tanner', position: 'Business Analyst', image : dp1 , source: 'Indeed', expectedCtc: '21 LPA', experience: '7 years', education: 'B.Com', availability: 'Immediate', resume: 'Resume_Nicholas.pdf', email: 'amarendera2312@gmail.com',ContactNumber: '91+ 78767 34342', gender: 'Female', address: 'Gachibowli ' , city : 'Hyderabad' , state : 'Telangana' , pincode : 534205, jobtitle: 'UI/UX Designer',
  //   domain: 'IT',
  //   jobtype: 'FullTime',
  //   expectedctc: '12LPA',
  //   prefjobloc : 'chennai',
  //   specialization: 'Finance',
  //   university: 'Veltech University',
  //   prevcgpa: '8.98',
  //   internship: '@infosys',
  //   Prevexp : 'Experienced',
  //   curjobtitle: 'UI/UX designer',
  //   curcompany: 'Accenture',
  //   joblevel: 'Experienced level',
  //   location: 'Hyderabad',
  //   currentctc: '25LPA',
  //   summary: 'Immediate Joiner',
  //   softskills: 'Fluent in English',
  //   Technicalskills: 'HTML ,CSS,JS, React TS', },
  // { date: new Date(2024, 1, 13), id: 9816, name: 'Mr. Justin Richardson', position: 'Business Analyst' , image : dp1 , source: 'LinkedIn', expectedCtc: '19 LPA', experience: '4 years', education: 'MBA', availability: '3 Weeks', resume: 'Resume_Justin_2.pdf' , email: 'amarendera2312@gmail.com',ContactNumber: '91+ 78767 34342', gender: 'Female', address: 'Gachibowli ' , city : 'Hyderabad' , state : 'Telangana' , pincode : 534205, jobtitle: 'UI/UX Designer',
  //   domain: 'IT',
  //   jobtype: 'FullTime',
  //   expectedctc: '12LPA',
  //   prefjobloc : 'chennai',
  //   specialization: 'Finance',
  //   university: 'Veltech University',
  //   prevcgpa: '8.98',
  //   internship: '@infosys',
  //   Prevexp : 'Experienced',
  //   curjobtitle: 'UI/UX designer',
  //   curcompany: 'Accenture',
  //   joblevel: 'Experienced level',
  //   location: 'Hyderabad',
  //   currentctc: '25LPA',
  //   summary: 'Immediate Joiner',
  //   softskills: 'Fluent in English',
  //   Technicalskills: 'HTML ,CSS,JS, React TS',},
  // { date: new Date(2024, 1, 13), id: 9817, name: 'Nicholas Tanner', position: 'Business Analyst', source: 'Naukri', image : dp1 , expectedCtc: '23 LPA', experience: '6 years', education: 'M.Com', availability: 'Immediate', resume: 'Resume_Nicholas_2.pdf', email: 'amarendera2312@gmail.com' ,ContactNumber: '91+ 78767 34342', gender: 'Female', address: 'Gachibowli ' , city : 'Hyderabad' , state : 'Telangana' , pincode : 534205, jobtitle: 'UI/UX Designer',
  //   domain: 'IT',
  //   jobtype: 'FullTime',
  //   expectedctc: '12LPA',
  //   prefjobloc : 'chennai',
  //   specialization: 'Finance',
  //   university: 'Veltech University',
  //   prevcgpa: '8.98',
  //   internship: '@infosys',
  //   Prevexp : 'Experienced',
  //   curjobtitle: 'UI/UX designer',
  //   curcompany: 'Accenture',
  //   joblevel: 'Experienced level',
  //   location: 'Hyderabad',
  //   currentctc: '25LPA',
  //   summary: 'Immediate Joiner',
  //   softskills: 'Fluent in English',
  //   Technicalskills: 'HTML ,CSS,JS, React TS',},
];

const Sourcing: React.FC = () => {
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<ApplicantData | null>(null);
  
  
  const [expandedAccordion, setExpandedAccordion] = useState<string | false>(false);

  const handleAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedAccordion(isExpanded ? panel : false);
  };

  const handleDialogOpen = () => setDialogOpen(true);
  const handleDialogClose = () => setDialogOpen(false);

  const handleDrawerOpen = (applicant: ApplicantData) => {
    setSelectedApplicant(applicant);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => setDrawerOpen(false);

  const [resumeFile, setResumeFile] = useState<File | null>(null);  // For storing resume file
  const [photoFile, setPhotoFile] = useState<File | null>(null);    // For storing photo file

  // Refs for file inputs (to trigger click programmatically)
  const resumeInputRef = useRef<HTMLInputElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  // Handle resume upload
  const handleResumeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResumeFile(file);
    }
  };

  // Handle photo upload
  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPhotoFile(file);
    }
  };

  // Simulating a form submit
  const handleSubmit = () => {
    if (!resumeFile || !photoFile) {
      alert('Please upload both resume and profile photo.');
      return;
    }

    // Simulate file upload or handle form submission
    console.log('Resume:', resumeFile);
    console.log('Photo:', photoFile);

    // Close dialog after submission
    handleDialogClose();
  };

  const [filteredData, setFilteredData] = useState(applicants);
  const [, setFilterSource] = useState('Show All');

  const handleFilter = (source: string) => {
    setFilterSource(source);
    if (source === 'Show All') {
      setFilteredData(applicants);
    } else {
      setFilteredData(applicants.filter((applicant) => applicant.source === source));
    }
  };

  const commonTextFieldStyles = {
    boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.10)',
    background: '#fff',
    border: '1px solid  #E8EBED',
    borderRadius: '5px',
    '& input': {
      textAlign: 'right',
    },
  };//accordion text field styles
  
 

  // Count applicants by source
  const countBySource = (source: string) => {
    if (source === 'Show All') return applicants.length;
    return applicants.filter((applicant) => applicant.source === source).length;
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'LinkedIn':
        return linkedin;
      case 'Naukri':
        return naukri;
      case 'Indeed':
        return indeed;
      default:
        return '';
    }
  };
  const rotateOpen = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(180deg);
  }
`;

const rotateClose = keyframes`
  from {
    transform: rotate(180deg);
  }
  to {
    transform: rotate(0deg);
  }
`;


  return (
    <Box p={4}>
      <Box p={4}>
      <Grid container spacing={3} alignItems="center">
        {/* Search Field */}
        <Box></Box>
        <Grid item xs={6} sm={3}>
          <TextField
            variant="outlined"
            placeholder="Search by ID"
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
        </Grid>

        {/* IT Department and Full Stack Developer Buttons */}
        <Grid item xs={6} sm={5} container spacing={2}>
          <Grid item>
            <Button variant="outlined" sx={{ color: '#534feb', borderRadius: '12px', padding: '16px 24px' }}>
              IT Department
            </Button>
          </Grid>
          <Grid item>
            <Button variant="outlined" sx={{ color: '#534feb', borderRadius: '12px', padding: '16px 24px' }}>
              Full Stack Developer
            </Button>
          </Grid>
        </Grid>

        {/* Calendar on the Right */}
        <Grid item xs={12} sm={4}>
  <Box sx={{ p: 2 }}>
    <Grid container spacing={16}>
      {/* Button with Image and Date */}
      <Grid item xs={4}>
        <Button
          sx={{
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 1, // Adds space between the image and text
            
            borderRadius: '12px',
            border: '1px solid rgba(0, 0, 0, 0.20)',
            textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap', // Prevent wrapping
            overflow: 'hidden', 
            padding: '16px 24px'// Hide overflow text
          }}
        >
          <img src={calender} alt="Calendar Icon" />
          4 Oct 2024
        </Button>
      </Grid>

      {/* Add Applicant Button */}
      <Grid item xs={6}>
        <Button
        onClick={handleDialogOpen}
          variant="contained"
          color="primary"
          sx={{  background: '#534FEB', color: '#ffff', borderRadius: '12px', display: 'flex' ,textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap', // Prevent wrapping
            overflow: 'hidden', 
            padding: '16px 24px', justifyContent: 'flex-end' }}
        >
          Add Applicant
        </Button>
      </Grid>
    </Grid>
  </Box>
</Grid>

      </Grid>
    </Box>

      {/* Filter Buttons with Counts */}
      <Box mt={3} display="flex" gap={2}>
        <Chip
          label={
            <Box display="flex" alignItems="center">
              <img src={dashboard}  alt="Dashboard" style={{ marginRight: 8 , }} />
              <Typography>
                Show All{' '}
                <Box
                  component="span"
                  sx={{
                    backgroundColor: '#534feb',
                    borderRadius: '50%',
                    color: '#fff',
                    padding: '2px 8px',
                    marginLeft: '8px',
                    fontSize: '0.9rem',

                  }}
                >
                  {countBySource('Show All')}
                </Box>
              </Typography>
            </Box>
          }
          sx={{ backgroundColor: 'rgba(83, 79, 235, 0.10)', borderRadius: '12px 12px 0px 0px', padding: '20px 32px' }}
        
          clickable
          onClick={() => handleFilter('Show All')}
        />
        <Chip
          label={
            <Box display="flex" alignItems="center">
              <img src={linkedin} alt="LinkedIn" style={{ marginRight: 8 , height: 23 }} />
              <Typography>
                LinkedIn{' '}
                <Box
                  component="span"
                  sx={{
                    backgroundColor: '#534feb',
                    borderRadius: '50%',
                    color: '#fff',
                    padding: '2px 8px',
                    marginLeft: '8px',
                    fontSize: '0.9rem',
                  }}
                >
                  {countBySource('LinkedIn')}
                </Box>
              </Typography>
            </Box>
          }
          sx={{ backgroundColor: 'rgba(83, 79, 235, 0.10)', borderRadius: '12px 12px 0px 0px', padding: '20px 32px' }}
          clickable
          onClick={() => handleFilter('LinkedIn')}
        />
        <Chip
          label={
            <Box display="flex" alignItems="center">
              <img src={naukri} alt="Naukri" style={{ marginRight: 8 ,  height: 23  }} />
              <Typography>
                Naukri{' '}
                <Box
                  component="span"
                  sx={{
                    backgroundColor: '#534feb',
                    borderRadius: '50%',
                    color: '#fff',
                    padding: '2px 8px',
                    marginLeft: '8px',
                    fontSize: '0.9rem',
                  }}
                >
                  {countBySource('Naukri')}
                </Box>
              </Typography>
            </Box>
          }
          sx={{ backgroundColor: 'rgba(83, 79, 235, 0.10)',borderRadius: '12px 12px 0px 0px', padding: '20px 32px' }}
          clickable
          onClick={() => handleFilter('Naukri')}
        />
        <Chip
          label={
            <Box display="flex" alignItems="center">
              <img src={indeed} alt="Indeed" style={{ marginRight: 8 }} />
              <Typography>
                Indeed{' '}
                <Box
                  component="span"
                  sx={{
                    backgroundColor: '#534feb',
                    borderRadius: '50%',
                    color: '#fff',
                    padding: '2px 8px',
                    marginLeft: '8px',
                    fontSize: '0.9rem',
                  }}
                >
                  {countBySource('Indeed')}
                </Box>
              </Typography>
            </Box>
          }
          sx={{ backgroundColor: 'rgba(83, 79, 235, 0.10)', borderRadius: '12px 12px 0px 0px', padding: '20px 32px' }}
          clickable
          onClick={() => handleFilter('Indeed')}
        />
      </Box>

      {/* Table */}
      <Paper sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Applicant ID</TableCell>
              <TableCell>Name Details</TableCell>
              <TableCell>Position</TableCell>
              <TableCell>Source</TableCell>
              <TableCell>Expected CTC</TableCell>
              <TableCell>Experience</TableCell>
              <TableCell>Education</TableCell>
              <TableCell>Availability</TableCell>
              <TableCell>Resume</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData.map((applicant) => (
              <TableRow key={applicant.id}>
                <TableCell>{applicant.date.toLocaleDateString()}</TableCell>
                <TableCell sx={{ color: '#55B7FF' }}>{`#${applicant.id}`}</TableCell>

                <TableCell>
  <Box display="flex" flexDirection="row" alignItems="center">
    <img
      src={applicant.image}
      alt={applicant.name}
      style={{ width: 40, height: 40, borderRadius: '50%' }}
    />
    <Box display="flex" flexDirection="column" marginLeft={2}> {/* Add marginLeft for spacing */}
      {/* Bold name */}
      <Typography sx={{ fontWeight: 'bold' }}>
        {applicant.name}
      </Typography>
      {/* Light-colored email */}
      <Typography sx={{ color: 'gray' }}>
        {applicant.email}
      </Typography>
    </Box>
  </Box>
</TableCell>



                <TableCell>{applicant.position}</TableCell>
                  {/* Source Column with Icon */}
          <TableCell>
            <Box display="flex" alignItems="center">
              <img
                src={getSourceIcon(applicant.source)}
                alt={applicant.source}
                style={{ width: '20px', height: '20px', marginRight: '8px' }}
              />
              <Typography>{applicant.source}</Typography>
            </Box>
          </TableCell>
                <TableCell>{applicant.expectedCtc}</TableCell>
                <TableCell>{applicant.experience}</TableCell>
                <TableCell>{applicant.education}</TableCell>
                <TableCell>{applicant.availability}</TableCell>
               <TableCell>
  {applicant.resume ? (
    <a href={`/${applicant.resume}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        style={{ marginRight: '8px' }} // Optional: Add some spacing between icon and text (if any)
      >
        <path
          d="M13 9H18.5L13 3.5V9ZM6 2H14L20 8V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V4C4 2.89 4.89 2 6 2ZM14 20V19C14 17.67 11.33 17 10 17C8.67 17 6 17.67 6 19V20H14ZM10 12C9.46957 12 8.96086 12.2107 8.58579 12.5858C8.21071 12.9609 8 13.4696 8 14C8 14.5304 8.21071 15.0391 8.58579 15.4142C8.96086 15.7893 9.46957 16 10 16C10.5304 16 11.0391 15.7893 11.4142 15.4142C11.7893 15.0391 12 14.5304 12 14C12 13.4696 11.7893 12.9609 11.4142 12.5858C11.0391 12.2107 10.5304 12 10 12Z"
          fill="#534FEB"
        />
      </svg>
      {/* Optionally display the filename or keep only the icon */}
    </a>
  ) : (
    'No Resume'
  )}
</TableCell>

                <TableCell>
                <IconButton >
                <img src= {eye}  onClick={() => handleDrawerOpen(applicant)} />
                
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>


<Dialog
  open={dialogOpen}
  onClose={handleDialogClose}
  PaperProps={{
    style: {
      borderRadius: '12px',
      boxShadow: ' 0px 37.5px 187.5px -39.75px rgba(83, 79, 235, 0.20) inset',
      overflow: 'visible', // Allow overflow to make sure the close icon is visible
    },
  }}
>
  <Box
    component="img"
    src={close} // Replace with your actual SVG path
    alt="Close"
    onClick={handleDialogClose}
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
        src={material}
        alt="Material Icon"
        style={{
          marginRight: '8px',
          border: '1px solid rgba(83, 79, 235, 0.10)',
  
        }}
      />
    <Box>
  <Typography variant="h6" color="primary" sx={{ lineHeight: 1 }}>
    Add Applicant
  </Typography>
  <Typography variant="subtitle2" sx={{ fontWeight: 100 }}>
    A job title must describe one possible only
  </Typography>
</Box>

    </Box>
  </DialogTitle>
      <DialogContent dividers>
        {/* Custom Upload Resume */}
        <Box 
  sx={{ 
    border: '1px dashed rgba(83, 79, 235, 0.3)', 
    p: 2, 
    borderRadius: '12px', 
    textAlign: 'center', 
    mb: 2, 
    cursor: 'pointer' 
  }} 
  onClick={() => resumeInputRef.current?.click()} // Trigger file input on click
>
  {/* Add flex container for the image and the text */}
  <Box 
    sx={{ 
      display: 'flex', 
      alignItems: 'center',   // Center align image and text vertically
      justifyContent: 'center', // Center align horizontally
      mb: 1  ,
      gap: '9px',// Add margin-bottom for spacing from the next text
    }}
  >
     <Typography color='success'>Upload Resume</Typography>
    <img src={cloud} alt="Cloud Icon" style={{ marginRight: '8px' }} />  
    
  </Box>

  {/* Rest of the content on the next line */}
  <Typography variant="caption">Upload .txt, .doc, .pdf, or .docx Max file size 3MB</Typography>
  {resumeFile && <Typography variant="body2" color="primary">Selected: {resumeFile.name}</Typography>}
</Box>

        <input
          ref={resumeInputRef}
          type="file"
          accept=".txt,.doc,.docx,.pdf"
          onChange={handleResumeUpload}
          style={{ display: 'none' }} // Hide the file input
        />

        {/* Custom Add Photo Button */}
        <Box sx={{ display: 'flex', justifyContent : 'center' , gap:'20px' ,alignItems: 'center', mb: 2 }}>
          
          <img src= {profile} style= {{ border: '1px dashed rgba(83, 79, 235, 0.3)' , padding: '16px 24px'}} />
          <Box>
          <Typography  variant="body1" color="black" > Add a Photo to your profile</Typography>
          
          <Button
            variant="outlined"
            onClick={() => photoInputRef.current?.click()} // Trigger file input on click
            sx={{ textTransform: 'none' }} // Preserve button text casing
          >
            Add Photo
          </Button>
          </Box>
          {photoFile && <Typography variant="body2" color="primary" sx={{ ml: 2 }}>Selected: {photoFile.name}</Typography>}
        </Box>
        <input
          ref={photoInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          style={{ display: 'none' }} // Hide the file input
        />

        {/* Form Fields */}
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography>Indent Number<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='9796' fullWidth margin="dense" />
          </Grid>
          <Grid item xs={6}>
            <Typography>Name<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='Sowmya' fullWidth margin="dense" />
          </Grid>
        </Grid>

        {/* Email and Contact Number */}
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography>Email<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='sree1467@gmail.com' fullWidth margin="dense" />
          </Grid>
          <Grid item xs={6}>
            <Typography>Contact Number<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='91+ 75875 34321' fullWidth margin="dense" />
          </Grid>
        </Grid>

        {/* Experience and Job Title */}
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography>Experience<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='"7 years"' fullWidth margin="dense" />
          </Grid>
          <Grid item xs={6}>
            <Typography>Job Title<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='"UI Developer"' fullWidth margin="dense" />
          </Grid>
        </Grid>

        {/* Education and Availability */}
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography>Education<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='Btech' fullWidth margin="dense" />
          </Grid>
          <Grid item xs={6}>
            <Typography>Availability<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='Immediate Joiner' fullWidth margin="dense" />
          </Grid>
        </Grid>

        {/* Expected CTC and Source */}
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography>Expected CTC<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='24 LPA' fullWidth margin="dense" />
          </Grid>
          <Grid item xs={6}>
            <Typography>Source<span style={{ color: 'red' }}>*</span></Typography>
            <TextField placeholder='LinkedIn' fullWidth margin="dense" />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleDialogClose} variant="outlined" sx={{ padding: ' 7.5px 24px', color: '#534feb', borderRadius: '12px'  }}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained"  sx={{  padding: ' 7.5px 24px', background: '#534FEB', color: '#ffff', borderRadius: '12px'  }}color="primary">Submit</Button>
      </DialogActions>
    </Dialog>


 
    <Drawer
     anchor="right"
     open={drawerOpen}
     onClose={handleDrawerClose}
     sx={{
      '& .MuiDrawer-paper': {
       width: 350,
       position: 'absolute',
       right:'30px',
       marginTop: '20px',
       marginBottom: '20px',
       height:' 97vh',
       padding: 1,
       fontSize: '8px',
       borderRadius: '10px', // Applying border-radius
       boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)' // Optional shadow for drawer
    }
  }}
>
  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
    {/* Drawer Heading */}
    <Typography variant="h6" sx={{ color: '#534feb' }}>
      Application Details
    </Typography>
    {/* Close Icon */}
    <IconButton onClick={handleDrawerClose}>
      <CloseIcon />
    </IconButton>
  </Box>

  {/* Accordion for Candidate Details */}
  <Accordion 
   sx={{
    boxShadow: 'none',          // Remove default box shadow
    '&:before': {
      display: 'none',          // Remove the default border before the accordion
    },
  }}  
   expanded={expandedAccordion === 'panel1'}
   onChange={handleAccordionChange('panel1')} >


<AccordionSummary
  expandIcon={
    <ExpandMoreIcon
      sx={{
        border: '1px solid #f4f4ff',       // Apply solid black border
        backgroundColor: '#f4f4ff',      // Set background color
        borderRadius: '50%',             // Make the border circular
        width: '27px',                   // Adjust the width (for better circular appearance)
        height: '27px',                  // Adjust the height (for better circular appearance)
        display: 'flex',                 // Center the icon inside the circle
        alignItems: 'center',
        justifyContent: 'center',
        animation: expandedAccordion === 'panel1' 
          ? `${rotateOpen} 0.5s ease-in-out` 
          : `${rotateClose} 0.5s ease-in-out`,
      }}
    />
  }
>

      <Typography>Candidate Details</Typography>
    </AccordionSummary>
    <AccordionDetails
     sx={{
      transition: 'max-height 0.5s ease-in-out', // Smooth drop-down effect for details
      overflow: 'hidden',
    }}
    >
      {/* Candidate Details Fields */}
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.name || ''}
        InputProps={{
          startAdornment: ( <InputAdornment position="start"  sx={{ width: '50%' }}>
        Name:</InputAdornment>),
         sx: {  
          boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.10)',
          background: '#fff',
          border: '1px solid  #E8EBED ',
          borderRadius: '5px',
          '& input': {
            textAlign: 'right', // Aligns the input value to the right
          },
        },
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.email || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start"  sx={{ width: '50%' }} >Email:</InputAdornment>),
           sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
    <TextField
  fullWidth
  size="small" // Reduce the size of the input field
  value={selectedApplicant?.ContactNumber || ''}
  InputProps={{
    startAdornment: (
      <InputAdornment position="start" sx={{ width: '50%' }}>
        Contact Number:
      </InputAdornment>
    ),
    sx: commonTextFieldStyles,
  }}
  sx={{ mb: 2 }} // Add margin-bottom
/>

       <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.gender || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start" sx={{ width: '50%' }}>Gender:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={applicants[0].address}
        InputProps={{
          startAdornment:( <InputAdornment position="start" sx={{ width: '50%' }}>Address:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.city || ''}
        InputProps={{
          startAdornment:( <InputAdornment position="start">City:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />

<TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={applicants[0].state}
        InputProps={{
          startAdornment:( <InputAdornment position="start">State:</InputAdornment>),
          sx: {boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.10)',
            background: '#fff',
            border: '1px solid  #E8EBED ',
            borderRadius: '5px',
            '& input': {
              textAlign: 'right', // Aligns the input value to the right
            },
          },
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
     
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.pincode || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start">Pincode:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
    </AccordionDetails>
  </Accordion>

  {/* Accordion for Job Reference */}
  <Accordion  
   sx={{
    boxShadow: 'none',          // Remove default box shadow
 
  }}  
  expanded={expandedAccordion === 'panel2'}
   onChange={handleAccordionChange('panel2')}>

    <AccordionSummary expandIcon={<ExpandMoreIcon  
       sx={{
        border: '1px solid #f4f4ff',       
        backgroundColor: '#f4f4ff',      
        borderRadius: '50%',            
        width: '27px',                 
        height: '27px',                
        display: 'flex',                
        alignItems: 'center',
        justifyContent: 'center',
        animation: expandedAccordion === 'panel1' 
          ? `${rotateOpen} 0.5s ease-in-out` 
          : `${rotateClose} 0.5s ease-in-out`,
      }}
     />}>
      <Typography>Job Reference</Typography>
    </AccordionSummary>
    <AccordionDetails  
    sx={{
      Transition: 'max-height 0.5s ease-in-out', // Smooth drop-down effect for details
      overflow: 'hidden',
    }}>
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.jobtitle || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start" sx={{ width: '50%' }}>Job Title:</InputAdornment>),
          sx: {  
            boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.10)',
            background: '#fff',
            border: '1px solid  #E8EBED ',
            borderRadius: '5px',
            '& input': {
              textAlign: 'right', // Aligns the input value to the right
            },
          },
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.domain || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start" sx={{ width: '50%' }}>Domain:</InputAdornment>),
          sx: {  
            boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.10)',
            background: '#fff',
            border: '1px solid  #E8EBED ',
            borderRadius: '5px',
            '& input': {
              textAlign: 'right', // Aligns the input value to the right
            },
          },
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.jobtype|| ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start" sx={{ width: '50%' }}>Job Type:</InputAdornment>),
          sx: {  
            boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.10)',
            background: '#fff',
            border: '1px solid  #E8EBED ',
            borderRadius: '5px',
            '& input': {
              textAlign: 'right', // Aligns the input value to the right
            },
          },
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.expectedCtc || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start" sx={{ width: '50%' }}>Expected CTC:</InputAdornment>),
          sx: {  
            boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.10)',
            background: '#fff',
            border: '1px solid  #E8EBED ',
            borderRadius: '5px',
            '& input': {
              textAlign: 'right', // Aligns the input value to the right
            },
          },
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.prefjobloc|| ''}
        InputProps={{
          startAdornment:( <InputAdornment position="start" sx={{ width: '50%' }}>Preferred Job Location:</InputAdornment>),
          sx: {  
            boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.10)',
            background: '#fff',
            border: '1px solid  #E8EBED ',
            borderRadius: '5px',
            '& input': {
              textAlign: 'right', // Aligns the input value to the right
            },
          },
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
    </AccordionDetails>
  </Accordion>

  {/* Accordion for Education */}
  <Accordion  sx={{
    boxShadow: 'none',          // Remove default box shadow
  
  }}  >
    <AccordionSummary expandIcon={<ExpandMoreIcon 
        sx={{
          border: '1px solid #f4f4ff',       // Apply solid black border
          backgroundColor: '#f4f4ff',      // Set background color
          borderRadius: '50%',             // Make the border circular
          width: '27px',                   // Adjust the width (for better circular appearance)
          height: '27px',                  // Adjust the height (for better circular appearance)
          display: 'flex',                 // Center the icon inside the circle
          alignItems: 'center',
          justifyContent: 'center',
          animation: expandedAccordion === 'panel1' 
            ? `${rotateOpen} 0.5s ease-in-out` 
            : `${rotateClose} 0.5s ease-in-out`,
        }}
      />
   
  }>
      <Typography>Education</Typography>
    </AccordionSummary>
    <AccordionDetails>
      {/* Education Fields */}
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.education || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start">Education:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.specialization || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start"sx={{ width: '50%' }}>Field Of Study:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.university || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start" sx={{ width: '50%' }}>University:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.prevcgpa|| ''}
        InputProps={{
          startAdornment: <InputAdornment position="start" sx={{ width: '50%' }}>CGPA:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.internship || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start" sx={{ width: '50%' }}>Internship :</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
    </AccordionDetails>
  </Accordion>

  {/* Accordion for Work Experience */}
  <Accordion  sx={{
    boxShadow: 'none',          // Remove default box shadow
   
  }}  >
    <AccordionSummary expandIcon={<ExpandMoreIcon 
        sx={{
          border: '1px solid #f4f4ff',       // Apply solid black border
          backgroundColor: '#f4f4ff',      // Set background color
          borderRadius: '50%',             // Make the border circular
          width: '27px',                   // Adjust the width (for better circular appearance)
          height: '27px',                  // Adjust the height (for better circular appearance)
          display: 'flex',                 // Center the icon inside the circle
          alignItems: 'center',
          justifyContent: 'center',
          animation: expandedAccordion === 'panel1' 
            ? `${rotateOpen} 0.5s ease-in-out` 
            : `${rotateClose} 0.5s ease-in-out`,
        }}
       />}>
      <Typography>Work Experience</Typography>
    </AccordionSummary>
    <AccordionDetails>
      {/* Work Experience Fields */}
      <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.Prevexp || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start" sx={{ width: '50%' }}>Work Experience:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.experience || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start"sx={{ width: '50%' }}>Experience in years:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.curjobtitle || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start"sx={{ width: '50%' }}>Current Job Title:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.curcompany || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start"sx={{ width: '50%' }}>Current Company:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
       <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.joblevel || ''}
        InputProps={{
          startAdornment: <InputAdornment position="start" sx={{ width: '50%' }}>Job Level:</InputAdornment>,
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.location || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start" sx={{ width: '50%' }}>Location:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.currentctc || ''}
        InputProps={{
          startAdornment:( <InputAdornment position="start" sx={{ width: '50%' }}>Current CTC:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
        <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.summary || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start" sx={{ width: '50%' }}>Summary:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
    </AccordionDetails>
  </Accordion>

  {/* Accordion for Skills */}
  <Accordion  sx={{
    boxShadow: 'none',  
         // Remove default box shadow
   
  }}  >
    <AccordionSummary expandIcon={<ExpandMoreIcon 
        sx={{
          border: '1px solid #f4f4ff',       // Apply solid black border
          backgroundColor: '#f4f4ff',      // Set background color
          borderRadius: '50%',             // Make the border circular
          width: '27px',                   // Adjust the width (for better circular appearance)
          height: '27px',                  // Adjust the height (for better circular appearance)
          display: 'flex',                 // Center the icon inside the circle
          alignItems: 'center',
          justifyContent: 'center',
          animation: expandedAccordion === 'panel1' 
            ? `${rotateOpen} 0.5s ease-in-out` 
            : `${rotateClose} 0.5s ease-in-out`,
        }}
      />}>
      <Typography>Skills</Typography>
    </AccordionSummary>
    <AccordionDetails>



      {/* Skills Fields */}
    
       <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.softskills || ''}
        InputProps={{
          startAdornment: ( <InputAdornment position="start" sx={{ width: '50%' }}>Soft Skills:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
       <TextField
        fullWidth
        size="small" // Reduce the size of the input field
        value={selectedApplicant?.Technicalskills || ''}
        InputProps={{
          startAdornment: (<InputAdornment position="start" sx={{ width: '50%' }}> Technical Skills:</InputAdornment>),
          sx: commonTextFieldStyles,
        }}
        sx={{ mb: 2 }} // Add margin-bottom
      />
     
    </AccordionDetails>
  </Accordion>

  <Box display="flex" justifyContent="center">
    <IconButton onClick={handleDrawerClose}>
      <Button
        variant="contained"
        sx={{
          background: '#534FEB',
          color: '#ffff',
          borderRadius: '12px',
          padding: '8px 149px',
        
        }}
      >
        Close
      </Button>
    </IconButton>
  </Box>
</Drawer>















    
    </Box>
  );
};

export default Sourcing;








