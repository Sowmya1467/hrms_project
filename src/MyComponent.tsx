// import React, { useState } from 'react';
// import {
//   Checkbox,
//   Button,
//   Grid,
//   Typography,
//   Card,
//   CardContent,
//   Box,
//   Dialog,
//   DialogContent,
//   DialogActions,
//   Tabs,
//   Tab,
// } from '@mui/material';

// import career from "./assets/career.svg";
// import linkedin from "./assets/linkedin.svg";
// import naukri from "./assets/naukari.svg";

// const MyComponent: React.FC = () => {
//   // Form states
//   const [requisitionId, setRequisitionId] = useState('');
//   const [jobTitle, setJobTitle] = useState('');
//   const [deadline, setDeadline] = useState('');
//   const [numPosts, setNumPosts] = useState('');
//   const [priority, setPriority] = useState('High');

//   // Checkbox states
//   const [linkedinChecked, setLinkedinChecked] = useState(false);
//   const [naukriChecked, setNaukriChecked] = useState(false);
//   const [careerPortalChecked, setCareerPortalChecked] = useState(false);
//   const [internalPostingChecked, setInternalPostingChecked] = useState(false);

//   // Dialog open/close state
//   const [dialogOpen, setDialogOpen] = useState(false);

//   // Tab state
//   const [tabValue, setTabValue] = useState(0);

//   const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
//     setTabValue(newValue);
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Handle form data submission
//     console.log({
//       requisitionId,
//       jobTitle,
//       deadline,
//       numPosts,
//       priority,
//       linkedIn: linkedinChecked,
//       naukri: naukriChecked,
//       careerPortal: careerPortalChecked,
//       internalPosting: internalPostingChecked,
//     });
//     setDialogOpen(false); // Close the dialog after submitting the form
//   };

//   const handleOpenDialog = () => {
//     setDialogOpen(true); // Open the dialog when the "Post Job" button is clicked
//   };

//   const handleCloseDialog = () => {
//     setDialogOpen(false); // Close dialog without submitting
//   };

//   return (
//     <>
//       {/* Post Job Button to open Dialog */}
//       <Button
//         variant="contained"
//         color="primary"
//         style={{ marginTop: '1rem', display: 'block', marginLeft: 'auto', marginRight: 'auto' }}
//         onClick={handleOpenDialog}
//       >
//         Post Job
//       </Button>

//       {/* Dialog with the form */}
//       <Dialog open={dialogOpen} onClose={handleCloseDialog} fullWidth maxWidth="md">
//         {/* Tabs for Job Posting */}
//         <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
//           <Tabs value={tabValue} onChange={handleTabChange} textColor="primary" indicatorColor="primary">
//             <Tab label="Post Options" />
           
//           </Tabs>
//         </Box>

//         <DialogContent>
//           <Box
//             sx={{
//               border: '2px solid rgba(83, 79, 235, 0.10)',
//               padding: '16px',
//               marginTop: '16px',
//             }}
//           >
//             <form onSubmit={handleSubmit} style={{ padding: '1rem', maxWidth: '800px', margin: '0 auto' }}>
//               <Grid container spacing={3}>
//                 {/* Requisition ID */}
//                 <Grid item xs={12} style={{ textAlign: 'center' }}>
//                   <label htmlFor="requisitionId" style={{ display: 'block', marginBottom: '8px' }}>
//                     Requisition ID
//                   </label>
//                   <input
//                     type="text"
//                     id="requisitionId"
//                     name="requisitionId"
//                     value={requisitionId}
//                     onChange={(e) => setRequisitionId(e.target.value)}
//                     style={{
//                       width: '50%',
//                       padding: '8px',
//                       margin: '0 auto',
//                       display: 'block',
//                       textAlign: 'center',
//                     }}
//                     required
//                   />
//                 </Grid>

//                 {/* Job Title and Deadline */}
//                 <Grid item xs={6}>
//                   <label htmlFor="jobTitle" style={{ display: 'block', marginBottom: '8px' }}>
//                     Job Title
//                   </label>
//                   <input
//                     type="text"
//                     id="jobTitle"
//                     name="jobTitle"
//                     value={jobTitle}
//                     onChange={(e) => setJobTitle(e.target.value)}
//                     style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
//                     required
//                   />
//                 </Grid>
//                 <Grid item xs={6}>
//                   <label htmlFor="deadline" style={{ display: 'block', marginBottom: '8px' }}>
//                     Deadline
//                   </label>
//                   <input
//                     type="date"
//                     id="deadline"
//                     name="deadline"
//                     value={deadline}
//                     onChange={(e) => setDeadline(e.target.value)}
//                     style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
//                     required
//                   />
//                 </Grid>

//                 {/* Number of Posts and Priority */}
//                 <Grid item xs={6}>
//                   <label htmlFor="numPosts" style={{ display: 'block', marginBottom: '8px' }}>
//                     Number of Posts
//                   </label>
//                   <input
//                     type="number"
//                     id="numPosts"
//                     name="numPosts"
//                     value={numPosts}
//                     onChange={(e) => setNumPosts(e.target.value)}
//                     style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
//                     required
//                   />
//                 </Grid>
//                 <Grid item xs={6}>
//                   <label htmlFor="priority" style={{ display: 'block', marginBottom: '8px' }}>
//                     Priority
//                   </label>
//                   <select
//                     id="priority"
//                     name="priority"
//                     value={priority}
//                     onChange={(e) => setPriority(e.target.value)}
//                     style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
//                     required
//                   >
//                     <option value="High">High</option>
//                     <option value="Medium">Medium</option>
//                     <option value="Low">Low</option>
//                   </select>
//                 </Grid>
//               </Grid>
//             </form>
//           </Box>

//           {/* Job boards checkboxes */}
//           <Box>
//             {/* First row of checkboxes */}
//             <Grid container spacing={2} style={{ marginTop: '1rem' }}>
//               <Grid item xs={6}>
//                 <Card variant="outlined" style={{ margin: '10px 0' }}>
//                   <CardContent>
//                   <Box display="flex" alignItems="center" flexDirection = 'column'>
//                   <Box ml={1} sx={{display: 'flex', gap:'4px' , justifyContent: 'flex-start', alignItems: 'flex-start' , marginLeft : '-242px'}} >
//                       <Checkbox
//                         checked={linkedinChecked}
//                         onChange={(e) => setLinkedinChecked(e.target.checked)}
//                         color="primary"
//                       />
                      
//                        <img src={linkedin} alt="Messages"  />
       
                     
                     
//                         <Typography variant="h6" style={{ fontSize: '1rem',marginTop: '9px' }}>LinkedIn</Typography>
//                       </Box>
//                         <Typography variant="caption" gutterBottom sx={{ display: 'block' }}>
//                         In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat voIn a laoreet
//                         </Typography>
//                       </Box>
                  
//                   </CardContent>
//                 </Card>
//               </Grid>

//               <Grid item xs={6}>
//                 <Card variant="outlined" style={{ margin: '10px 0' }}>
//                   <CardContent>
//                   <Box display="flex" alignItems="center" flexDirection = 'column'>
//                   <Box ml={1} sx={{display: 'flex', gap:'5px' , justifyContent: 'flex-start', alignItems: 'flex-start' , marginLeft : '-248px'}} >
//                       <Checkbox
//                         checked={naukriChecked}
//                         onChange={(e) => setNaukriChecked(e.target.checked)}
//                         color="primary"
//                       />
//                      <img src={naukri} alt="Messages" />
                    
//                         <Typography variant="h6" style={{ fontSize: '1rem',marginTop: '9px'  }}>Naukri</Typography>
//                      </Box>
//                         <Typography variant="caption" gutterBottom sx={{ display: 'block' }}>
//                         In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat voIn a laoreet
//                         </Typography>
//                       </Box>
                    
//                   </CardContent>
//                 </Card>
//               </Grid>
//             </Grid>

//             {/* Second row of checkboxes */}
//             <Grid container spacing={2}>
//               <Grid item xs={6}>
//                 <Card variant="outlined" style={{ margin: '10px 0' }}>
//                   <CardContent>
//                   <Box display="flex" alignItems="center" flexDirection = 'column'>
//                   <Box ml={1} sx={{display: 'flex', gap:'4px' , justifyContent: 'flex-start', alignItems: 'flex-start' , marginLeft : '-196px'}} >
//                       <Checkbox
//                         checked={careerPortalChecked}
//                         onChange={(e) => setCareerPortalChecked(e.target.checked)}
//                         color="primary"
//                       />
//                         <img src={career} alt="Messages" />
                     
//                         <Typography variant="h6" style={{ fontSize: '1rem' ,marginTop: '9px'}}>Career Portal</Typography>
//                        </Box>
//                         <Typography variant="caption" gutterBottom sx={{ display: 'block' }}>
//                         In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat voIn a laoreet
//                         </Typography>
//                       </Box>
                   
//                   </CardContent>
//                 </Card>
//               </Grid>

//               <Grid item xs={6}>
//                 <Card variant="outlined" style={{ margin: '10px 0' }}>
//                   <CardContent>
//                     <Box display="flex" alignItems="center" flexDirection = 'column'>
//                     <Box ml={1} sx={{display: 'flex', gap:'4px' , justifyContent: 'flex-start', alignItems: 'flex-start' , marginLeft : '-196px'}} >
//                       <Checkbox 
//                         checked={internalPostingChecked}
//                         onChange={(e) => setInternalPostingChecked(e.target.checked)}
//                         color="primary"
//                       />
                  
//                   <img src={career} alt="Messages" />
                     
//                         <Typography variant="h6" style={{ fontSize: '1rem', marginRight : '5px' , marginTop : '9px'}}>Internal Posting</Typography>
                      
//                         </Box>
//                         <Typography variant="caption" gutterBottom sx={{  }}>
//                         In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat voIn a laoreet
//                         </Typography>
//                       </Box>
                    
//                   </CardContent>
//                 </Card>
//               </Grid>
//             </Grid>
//           </Box>
//         </DialogContent>

//         {/* Dialog Actions */}
//         <DialogActions>
//           <Button onClick={handleCloseDialog} color="primary">Cancel</Button>
//           <Button onClick={handleSubmit} color="primary" variant="contained">Post A Job</Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// };

// export default MyComponent;



import React, { useState,} from 'react';
import {
  Button,
  Grid,
  Typography,
  Box,
  TextField,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  IconButton,
  Checkbox,
  Card,
  CardContent,
  InputAdornment,
} from '@mui/material';
import { Search,  } from '@mui/icons-material';
import close from "./assets/close.svg"
import searchfield1 from "./assets/Searchfield1.svg";
import searchfield2 from "./assets/Serachfield2.svg";
import material from './assets/materialdialog.svg'; 
import career from "./assets/career.svg";
import linkedin from "./assets/linkedin.svg";
import naukri from "./assets/naukari.svg";

const MyComponent: React.FC = () => {
 


  // Dialog open/close state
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
    <>
      {/* Post Job Button to open Dialog */}
      <Button
        variant="contained"
        color="primary"
        style={{ marginTop: '1rem', display: 'block', marginLeft: 'auto', marginRight: 'auto' }}
        onClick={handleOpenDialog}
      >
        Post Job
      </Button>

      {/* Dialog with the form */}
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
    </>
  );
};

export default MyComponent;
