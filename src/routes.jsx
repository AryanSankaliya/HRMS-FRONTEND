import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/common/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoadingSpinner from './components/common/LoadingSpinner';

// Pages - IMPORT ALL
import Home from './pages/Home';
import Login from './components/auth/Login';
import SignUp from './components/auth/SignUp';
import NotFound from './pages/NotFound';

// Dashboard Pages
import EmployeeDashboard from './components/dashboard/EmployeeDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';

// Profile Pages
import ProfileView from './components/profile/ProfileView';
import ProfileEdit from './components/profile/ProfileEdit';

// Attendance Pages
import AttendanceView from './components/attendance/AttendanceView';
import CheckInOut from './components/attendance/CheckInOut';
import AttendanceCalendar from './components/attendance/AttendanceCalendar';

// Leave Pages
import LeaveApply from './components/leave/LeaveApply';
import LeaveApproval from './components/leave/LeaveApproval';
import LeaveCard from './components/leave/LeaveCard';

// Payroll Pages
import PayrollView from './components/payroll/PayrollView';
import PaySlip from './components/payroll/PaySlip';

const AppRoutes = () => {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/home" element={<Home />} />

      {/* Protected Employee Routes */}
      <Route
        path="/employee"
        element={
          <ProtectedRoute role="employee">
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<EmployeeDashboard />} />
        <Route path="dashboard" element={<EmployeeDashboard />} />
        <Route path="profile" element={<ProfileView />} />
        <Route path="profile/edit" element={<ProfileEdit />} />
        <Route path="attendance" element={<AttendanceView />} />
        <Route path="check-in" element={<CheckInOut />} />
        <Route path="calendar" element={<AttendanceCalendar />} />
        <Route path="leave" element={<LeaveApply />} />
        <Route path="payroll" element={<PayrollView />} />
        <Route path="payslip" element={<PaySlip />} />
      </Route>

      {/* Protected Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="profile" element={<ProfileView />} />
        <Route path="attendance" element={<AttendanceView isAdmin />} />
        <Route path="leave-approval" element={<LeaveApproval />} />
        <Route path="payroll" element={<PayrollView isAdmin />} />
        <Route path="payslip" element={<PaySlip />} />
      </Route>

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;