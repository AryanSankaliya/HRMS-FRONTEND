import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  IconButton,
  Tooltip
} from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import TodayIcon from '@mui/icons-material/Today';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const AttendanceCalendar = ({ attendanceData = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Helper functions
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  const getMonthName = (month) => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[month];
  };

  const getDayName = (date) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  if (date instanceof Date) {
    return days[date.getDay()];
  }
  
  // If it's already a day number (0-6)
  if (typeof date === 'number' && date >= 0 && date <= 6) {
    return days[date];
  }
  
  return 'N/A';
};

  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const isWeekend = (dayIndex) => {
    return dayIndex === 0 || dayIndex === 6; // Sunday or Saturday
  };

  // Get current month/year
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const getAttendanceForDate = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return attendanceData.find(a => a.date === dateStr);
  };

  const getDayStatus = (day) => {
    if (day <= 0 || day > daysInMonth) {
      return { status: 'empty', label: '', color: 'transparent' };
    }

    const dayIndex = (firstDay + day - 1) % 7;
    if (isWeekend(dayIndex)) {
      return { status: 'weekend', label: 'Weekend', color: 'grey.300' };
    }

    const attendance = getAttendanceForDate(day);
    if (!attendance) return { status: 'not-recorded', label: 'N/A', color: 'grey.100' };

    switch (attendance.status) {
      case 'present':
        return { status: 'present', label: 'Present', color: 'success.light' };
      case 'absent':
        return { status: 'absent', label: 'Absent', color: 'error.light' };
      case 'half-day':
        return { status: 'half-day', label: 'Half Day', color: 'warning.light' };
      case 'leave':
        return { status: 'leave', label: 'Leave', color: 'info.light' };
      default:
        return { status: 'unknown', label: 'Unknown', color: 'grey.200' };
    }
  };

  const getDayIcon = (status) => {
    switch (status) {
      case 'present': return <CheckCircleIcon fontSize="small" />;
      case 'absent': return <CancelIcon fontSize="small" />;
      case 'half-day': return <AccessTimeIcon fontSize="small" />;
      case 'weekend': return null;
      default: return null;
    }
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Generate days array
  const days = [];
  const totalCells = 42; // 6 weeks * 7 days

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    days.push({ day: null, status: 'empty' });
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const status = getDayStatus(day);
    days.push({ day, status: status.status, data: getAttendanceForDate(day) });
  }

  // Empty cells after last day
  while (days.length < totalCells) {
    days.push({ day: null, status: 'empty' });
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <Card>
      <CardContent>
        {/* Calendar Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={prevMonth} size="small">
              <ArrowBackIosIcon fontSize="small" />
            </IconButton>
            <Typography variant="h5" fontWeight="600">
              {getMonthName(currentMonth)} {currentYear}
            </Typography>
            <IconButton onClick={nextMonth} size="small">
              <ArrowForwardIosIcon fontSize="small" />
            </IconButton>
          </Box>
          <IconButton onClick={goToToday} size="small">
            <TodayIcon />
          </IconButton>
        </Box>

        {/* Week Days Header */}
        <Grid container spacing={1} sx={{ mb: 1 }}>
          {weekDays.map((day) => (
            <Grid item xs key={day}>
              <Box sx={{ textAlign: 'center', py: 1 }}>
                <Typography variant="caption" fontWeight="600" color="text.secondary">
                  {day}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Calendar Days */}
// Line 159-162 mein change karo:
{/* Calendar Days */}
<Grid container spacing={1}>
  {days.map(({ day, status, data }, index) => {
    const dayStatus = getDayStatus(day);
    const isTodayCell = day && isToday(day);
    const dayIndex = (firstDay + (day || 0) - 1) % 7;
    const isWeekendCell = day && isWeekend(dayIndex);
    
    // ✅ Now use the variables to remove warnings
    const dayName = getDayName(dayIndex); // Get day name for the tooltip
    const cellBgColor = isWeekendCell ? 'grey.100' : dayStatus.color;

    return (
      <Grid item xs key={index}>
        {day ? (
          <Tooltip
            title={`${dayName} ${day} ${getMonthName(currentMonth)}: ${dayStatus.label}`} // ✅ Used dayName
            placement="top"
          >
            <Box
              sx={{
                height: 60,
                p: 1,
                borderRadius: 1,
                border: '1px solid',
                borderColor: isTodayCell ? 'primary.main' : 'divider',
                bgcolor: cellBgColor, // ✅ Used isWeekendCell
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                cursor: 'pointer',
                '&:hover': {
                  bgcolor: `${cellBgColor}CC`,
                  transform: 'scale(1.02)',
                  transition: 'all 0.2s'
                }
              }}
            >
              {/* Rest of the code remains same */}
                      {/* Day Number */}
                      <Typography
                        variant="caption"
                        fontWeight={isTodayCell ? '600' : '400'}
                        color={isTodayCell ? 'primary.main' : 'text.primary'}
                      >
                        {day}
                      </Typography>

                      {/* Status Icon */}
                      {getDayIcon(status) && (
                        <Box sx={{ mt: 0.5 }}>
                          {getDayIcon(status)}
                        </Box>
                      )}

                      {/* Hours */}
                      {data?.hours && (
                        <Typography variant="caption" sx={{ mt: 0.5 }}>
                          {data.hours}h
                        </Typography>
                      )}
                    </Box>
                  </Tooltip>
                ) : (
                  <Box sx={{ height: 60 }} />
                )}
              </Grid>
            );
          })}
        </Grid>

        {/* Legend */}
        <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography variant="subtitle2" gutterBottom>
            Legend
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Chip size="small" icon={<CheckCircleIcon />} label="Present" color="success" variant="outlined" />
            <Chip size="small" icon={<CancelIcon />} label="Absent" color="error" variant="outlined" />
            <Chip size="small" icon={<AccessTimeIcon />} label="Half Day" color="warning" variant="outlined" />
            <Chip size="small" label="Weekend" sx={{ bgcolor: 'grey.300' }} />
            <Chip size="small" label="Leave" color="info" variant="outlined" />
          </Box>
        </Box>

        {/* Summary */}
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Total Working Days: {daysInMonth - (Math.floor(daysInMonth / 7) * 2)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Present: {attendanceData.filter(a => a.status === 'present').length} days
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AttendanceCalendar;