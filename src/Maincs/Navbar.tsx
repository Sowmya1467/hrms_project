import React from "react";
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { styled } from '@mui/material/styles';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import bell from "../assets/Bell.svg";
import message from "../assets/Message.svg";
import settings from "../assets/Settings.svg";
import imageprofile from "../images/profile img of hrms.png";
import arrowdown from "../assets/arrowdown.svg";

interface NavBarProps {
  isSidebarOpen: boolean;
}

const NavBar: React.FC<NavBarProps> = ({  isSidebarOpen }) => { // Accept sidebar prop
  const BreadcrumbContainer = styled(Breadcrumbs)(({ theme }) => ({
    marginTop: theme.spacing(1),
    flexGrow: 1,
  }));

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: '#ffffff',
        boxShadow: 'none',
        transition: 'padding-left 0.3s ease-in-out', // Smooth transition
        paddingLeft:  isSidebarOpen ? '13.5rem' : '5rem', // Use sidebar prop to adjust padding
        width: '100%',
        
        borderBottom: '2px solid #f5f5f5',
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <BreadcrumbContainer separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
          <Link color="inherit" href="/Dashboard">
            Home
          </Link>
          <Link color="inherit" href="/getting-started/installation/">
            Hiring & Onboarding
          </Link>
          <Link color="textPrimary" href="/Indent" aria-current="page">
            Indent Request
          </Link>
        </BreadcrumbContainer>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <IconButton>
            <img src={bell} alt="Notification Bell" width="20" height="22" />
          </IconButton>
          <IconButton>
            <img src={message} alt="Messages" width="22" height="18" />
          </IconButton>
          <IconButton>
            <img src={settings} alt="Settings" width="22" height="20" />
          </IconButton>

          <div style={{ display: 'flex', alignItems: 'center', marginLeft: '1rem' }}>
            <img src={imageprofile} alt="Profile" style={{ borderRadius: '50%', width: '2rem', height: '2rem' }} />
            <img src={arrowdown} alt="Dropdown Arrow" width="12" height="6" style={{ marginLeft: '0.8rem' }} />
          </div>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
