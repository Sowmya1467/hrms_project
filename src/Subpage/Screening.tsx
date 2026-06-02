import  { useState } from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { styled } from '@mui/material/styles';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';


// Styling for Breadcrumbs
const BreadcrumbContainer = styled(Breadcrumbs)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

export default function Screening() {
  // State for the DatePicker component
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs());

  // Function to handle date change
  const handleDateChange = (newDate: Dayjs | null) => {
    setSelectedDate(newDate);
  };

  return (
    <div>
      {/* Breadcrumb Navigation */}
      <BreadcrumbContainer separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
        <Link color="inherit" href="/">
          Home
        </Link>
        <Link color="inherit" href="/getting-started/installation/">
          Hiring & Onboarding
        </Link>
        <Link color="textPrimary" href="/" aria-current="page">
          Indent Request
        </Link>
      </BreadcrumbContainer>

      {/* Page Header */}
      <h5>Screening</h5>

      {/* Date Picker for Date Selection */}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
         
          value={selectedDate}
          onChange={handleDateChange}
          // Use TextField directly instead of renderInput
          slotProps={{ textField: { fullWidth: true } }} // For a full-width input field
        />
      </LocalizationProvider>
    </div>
  );
}
