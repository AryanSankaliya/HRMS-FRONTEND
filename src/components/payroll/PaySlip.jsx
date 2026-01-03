import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Button,
  Divider
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import PrintIcon from '@mui/icons-material/Print';
import ReceiptIcon from '@mui/icons-material/Receipt';

const PaySlip = ({ payslipData }) => {
  const {
    employee = {
      name: 'John Doe',
      employeeId: 'EMP001',
      department: 'Engineering',
      position: 'Software Developer',
      bankAccount: '**** **** **** 1234'
    },
    month = 'March 2024',
    earnings = [
      { component: 'Basic Salary', amount: 60000 },
      { component: 'House Rent Allowance', amount: 12000 },
      { component: 'Conveyance Allowance', amount: 3000 },
      { component: 'Medical Allowance', amount: 2000 },
      { component: 'Performance Bonus', amount: 3000 },
    ],
    deductions = [
      { component: 'Provident Fund', amount: 2400 },
      { component: 'Professional Tax', amount: 200 },
      { component: 'Income Tax', amount: 6000 },
      { component: 'Health Insurance', amount: 1000 },
    ],
    summary = {
      totalEarnings: 80000,
      totalDeductions: 9600,
      netSalary: 70400,
      paymentDate: '2024-03-30',
      paymentMethod: 'Bank Transfer'
    }
  } = payslipData || {};

  const handleDownload = () => {
    alert('Payslip downloaded successfully!');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Card>
      <CardContent>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <ReceiptIcon sx={{ fontSize: 40, color: 'primary.main' }} />
            <Box>
              <Typography variant="h5" fontWeight="600">
                Salary Payslip
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {month}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<PrintIcon />}
              onClick={handlePrint}
            >
              Print
            </Button>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleDownload}
            >
              Download PDF
            </Button>
          </Box>
        </Box>

        <Divider sx={{ mb: 4 }} />

        {/* Employee & Payment Info */}
        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Employee Information
            </Typography>
            <Table size="small">
              <TableBody>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell><strong>{employee.name}</strong></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Employee ID</TableCell>
                  <TableCell>{employee.employeeId}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Department</TableCell>
                  <TableCell>{employee.department}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Position</TableCell>
                  <TableCell>{employee.position}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Payment Information
            </Typography>
            <Table size="small">
              <TableBody>
                <TableRow>
                  <TableCell>Payment Date</TableCell>
                  <TableCell><strong>{summary.paymentDate}</strong></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Payment Method</TableCell>
                  <TableCell>{summary.paymentMethod}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Bank Account</TableCell>
                  <TableCell>{employee.bankAccount}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Payment Status</TableCell>
                  <TableCell>
                    <Typography color="success.main" fontWeight="600">
                      Paid
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Grid>
        </Grid>

        {/* Earnings & Deductions */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom color="success.main">
                  Earnings
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableBody>
                      {earnings.map((earning, index) => (
                        <TableRow key={index}>
                          <TableCell>{earning.component}</TableCell>
                          <TableCell align="right">
                            ₹{earning.amount.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow sx={{ borderTop: '2px solid' }}>
                        <TableCell><strong>Total Earnings</strong></TableCell>
                        <TableCell align="right">
                          <strong>₹{summary.totalEarnings.toLocaleString()}</strong>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom color="error.main">
                  Deductions
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableBody>
                      {deductions.map((deduction, index) => (
                        <TableRow key={index}>
                          <TableCell>{deduction.component}</TableCell>
                          <TableCell align="right">
                            ₹{deduction.amount.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow sx={{ borderTop: '2px solid' }}>
                        <TableCell><strong>Total Deductions</strong></TableCell>
                        <TableCell align="right">
                          <strong>₹{summary.totalDeductions.toLocaleString()}</strong>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Net Salary */}
        <Card sx={{ mt: 4, bgcolor: 'primary.main', color: 'white' }}>
          <CardContent>
            <Grid container alignItems="center" justifyContent="space-between">
              <Grid item>
                <Typography variant="h5">
                  Net Salary Payable
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  After all deductions and additions
                </Typography>
              </Grid>
              <Grid item>
                <Typography variant="h3" fontWeight="700">
                  ₹{summary.netSalary.toLocaleString()}
                </Typography>
                <Typography variant="body2" align="right" sx={{ opacity: 0.9 }}>
                  Payment Date: {summary.paymentDate}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Footer Notes */}
        <Box sx={{ mt: 4, pt: 2, borderTop: '1px dashed', borderColor: 'divider' }}>
          <Typography variant="body2" color="text.secondary">
            <strong>Notes:</strong>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            1. This is an electronically generated payslip and does not require a signature.
          </Typography>
          <br />
          <Typography variant="caption" color="text.secondary">
            2. For any discrepancies, please contact the HR department within 7 days.
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PaySlip;