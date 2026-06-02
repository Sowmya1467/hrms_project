import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,

  Avatar,


  CircularProgress,

} from '@mui/material';



const Dashboard: React.FC = () => {
  return (
    <Box sx={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Sidebar */}


      {/* Main Content */}
      <Box sx={{ flex: 1, padding: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Welcome back, Soma Sekhar
          </Typography>
          <Avatar />
        </Box>

        <Grid container spacing={2} sx={{ marginTop: 2 }}>
          {/* Cards Section */}
          <Grid item xs={3}>
            <Paper sx={{ padding: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                This Month Attendance
              </Typography>
              <Typography variant="h4">134</Typography>
              <CircularProgress variant="determinate" value={50} />
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper sx={{ padding: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Total Applicants
              </Typography>
              <Typography variant="h4">124</Typography>
              <CircularProgress variant="determinate" value={75} />
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper sx={{ padding: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Job Openings
              </Typography>
              <Typography variant="h4">56</Typography>
            </Paper>
          </Grid>
          <Grid item xs={3}>
            <Paper sx={{ padding: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Total Employees
              </Typography>
              <Typography variant="h4">400</Typography>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ marginTop: 2 }}>
          {/* Attendance and Feed */}
          <Grid item xs={6}>
            <Paper sx={{ padding: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Today Attendance
              </Typography>
              <Typography variant="h4">344</Typography>
            </Paper>
          </Grid>
          <Grid item xs={6}>
            <Paper sx={{ padding: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Feed
              </Typography>
              <Typography variant="body1">Appreciation content here...</Typography>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;
