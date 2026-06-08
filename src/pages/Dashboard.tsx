import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';

import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory2';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AddIcon from '@mui/icons-material/Add';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import CancelIcon from '@mui/icons-material/Cancel';

const STATS = [
  {
    label: "Today's Sales",
    value: '$3,240',
    sub: '+12.5% vs yesterday',
    trend: 'up',
    icon: <AttachMoneyIcon />,
    color: 'primary.main',
    bg: 'primary.light',
  },
  {
    label: 'Monthly Revenue',
    value: '$48,560',
    sub: '+8.2% vs last month',
    trend: 'up',
    icon: <TrendingUpIcon />,
    color: 'secondary.main',
    bg: 'secondary.light',
  },
  {
    label: "Orders Today",
    value: '28',
    sub: '+4 since morning',
    trend: 'up',
    icon: <ShoppingBagIcon />,
    color: 'warning.main',
    bg: 'warning.light',
  },
  {
    label: 'Active Products',
    value: '156',
    sub: '12 low stock',
    trend: 'down',
    icon: <InventoryIcon />,
    color: 'error.main',
    bg: 'error.light',
  },
];

const RECENT_TRANSACTIONS = [
  { id: '#ORD-1892', customer: 'Sarah Johnson', avatar: 'SJ', items: 4, amount: '$128.50', status: 'completed', time: '2 min ago' },
  { id: '#ORD-1891', customer: 'Mike Chen', avatar: 'MC', items: 2, amount: '$67.00', status: 'completed', time: '15 min ago' },
  { id: '#ORD-1890', customer: 'Emma Davis', avatar: 'ED', items: 6, amount: '$245.00', status: 'pending', time: '32 min ago' },
  { id: '#ORD-1889', customer: 'Tom Wilson', avatar: 'TW', items: 1, amount: '$34.99', status: 'completed', time: '1 hr ago' },
  { id: '#ORD-1888', customer: 'Lisa Park', avatar: 'LP', items: 3, amount: '$91.75', status: 'cancelled', time: '2 hr ago' },
  { id: '#ORD-1887', customer: 'James Brown', avatar: 'JB', items: 5, amount: '$178.20', status: 'shipping', time: '3 hr ago' },
];

const TOP_PRODUCTS = [
  { name: 'iPhone 15 Case', category: 'Accessories', sold: 84, revenue: '$1,260', stock: 42, progress: 84 },
  { name: 'Wireless Earbuds', category: 'Electronics', sold: 63, revenue: '$3,150', stock: 15, progress: 63 },
  { name: 'Laptop Stand', category: 'Office', sold: 57, revenue: '$1,710', stock: 28, progress: 57 },
  { name: 'USB-C Hub', category: 'Electronics', sold: 48, revenue: '$2,400', stock: 33, progress: 48 },
  { name: 'Desk Organizer', category: 'Office', sold: 39, revenue: '$780', stock: 61, progress: 39 },
];

const QUICK_ACTIONS = [
  { label: 'New Sale', icon: <PointOfSaleIcon />, color: 'primary' as const },
  { label: 'Add Product', icon: <AddIcon />, color: 'secondary' as const },
  { label: 'View Orders', icon: <ShoppingBagIcon />, color: 'warning' as const },
  { label: 'Customers', icon: <PeopleIcon />, color: 'info' as const },
];

function StatusChip({ status }: { status: string }) {
  const map: Record<string, { label: string; color: 'success' | 'warning' | 'error' | 'info'; icon: React.ReactNode }> = {
    completed: { label: 'Completed', color: 'success', icon: <CheckCircleIcon sx={{ fontSize: 12 }} /> },
    pending: { label: 'Pending', color: 'warning', icon: <HourglassEmptyIcon sx={{ fontSize: 12 }} /> },
    cancelled: { label: 'Cancelled', color: 'error', icon: <CancelIcon sx={{ fontSize: 12 }} /> },
    shipping: { label: 'Shipping', color: 'info', icon: <LocalShippingIcon sx={{ fontSize: 12 }} /> },
  };
  const s = map[status] ?? map['pending'];
  return (
    <Chip
      label={s.label}
      color={s.color}
      size="small"
      icon={s.icon as React.ReactElement}
      sx={{ fontWeight: 600, fontSize: '0.7rem', height: 22 }}
    />
  );
}

export default function Dashboard() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Page header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: { xs: 'flex-start', sm: 'center' },
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          mb: 3,
          gap: 1.5,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ color: 'text.primary', mb: 0.25 }}>
            Dashboard
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {today}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <IconButton
            size="small"
            sx={{
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              display: { xs: 'none', md: 'flex' },
            }}
          >
            <Badge badgeContent={3} color="error">
              <NotificationsIcon fontSize="small" />
            </Badge>
          </IconButton>
          <Button
            variant="contained"
            startIcon={<PointOfSaleIcon />}
            size="small"
            sx={{ px: 2 }}
          >
            New Sale
          </Button>
        </Box>
      </Box>

      {/* Stats cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {STATS.map((stat) => (
          <Grid key={stat.label} size={{ xs: 6, sm: 6, md: 3 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: `${stat.color}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.25,
                      color: stat.trend === 'up' ? 'success.main' : 'error.main',
                      bgcolor: stat.trend === 'up' ? 'success.main' : 'error.main',
                      borderRadius: 1,
                      px: 0.75,
                      py: 0.25,
                    }}
                  >
                    {stat.trend === 'up'
                      ? <TrendingUpIcon sx={{ fontSize: 14, color: 'white' }} />
                      : <TrendingDownIcon sx={{ fontSize: 14, color: 'white' }} />
                    }
                  </Box>
                </Box>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: 'text.primary', mb: 0.25, fontSize: { xs: '1.1rem', sm: '1.5rem' } }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.25 }}>
                  {stat.label}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: stat.trend === 'up' ? 'success.main' : 'error.main',
                    fontWeight: 600,
                  }}
                >
                  {stat.sub}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Typography variant="subtitle2" sx={{ mb: 1.5, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '0.7rem' }}>
            Quick Actions
          </Typography>
          <Grid container spacing={1.5}>
            {QUICK_ACTIONS.map((action) => (
              <Grid key={action.label} size={{ xs: 6, sm: 3 }}>
                <Button
                  variant="outlined"
                  color={action.color}
                  startIcon={action.icon}
                  fullWidth
                  size="small"
                  sx={{
                    py: 1,
                    justifyContent: 'flex-start',
                    borderRadius: 2,
                    bgcolor: `${action.color}.main`,
                    color: 'white',
                    borderColor: 'transparent',
                    '&:hover': {
                      borderColor: 'transparent',
                      bgcolor: `${action.color}.dark`,
                    },
                  }}
                >
                  {action.label}
                </Button>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Bottom two-col section */}
      <Grid container spacing={2}>
        {/* Recent Transactions */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ height: '100%' }}>
            <Box
              sx={{
                px: 2.5,
                py: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography variant="subtitle1" sx={{ color: 'text.primary' }}>
                Recent Transactions
              </Typography>
              <Button
                size="small"
                endIcon={<ArrowForwardIcon />}
                sx={{ color: 'primary.main', fontWeight: 600 }}
              >
                View All
              </Button>
            </Box>
            <Divider />
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: 'background.default' }}>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', py: 1 }}>Order</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', py: 1 }}>Customer</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', py: 1, display: { xs: 'none', sm: 'table-cell' } }}>Items</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', py: 1 }}>Amount</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', py: 1 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', py: 1, display: { xs: 'none', md: 'table-cell' } }}>Time</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {RECENT_TRANSACTIONS.map((tx) => (
                    <TableRow
                      key={tx.id}
                      hover
                      sx={{ '&:last-child td': { border: 0 } }}
                    >
                      <TableCell sx={{ py: 1.25 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.8rem' }}>
                          {tx.id}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 1.25 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar
                            sx={{
                              width: 28,
                              height: 28,
                              fontSize: '0.65rem',
                              fontWeight: 700,
                              bgcolor: 'primary.light',
                              color: 'primary.contrastText',
                              display: { xs: 'none', sm: 'flex' },
                            }}
                          >
                            {tx.avatar}
                          </Avatar>
                          <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '0.8rem' }} noWrap>
                            {tx.customer}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ py: 1.25, display: { xs: 'none', sm: 'table-cell' } }}>
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                          {tx.items} items
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 1.25 }}>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '0.85rem' }}>
                          {tx.amount}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 1.25 }}>
                        <StatusChip status={tx.status} />
                      </TableCell>
                      <TableCell sx={{ py: 1.25, display: { xs: 'none', md: 'table-cell' } }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {tx.time}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* Top Products */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Card sx={{ height: '100%' }}>
            <Box
              sx={{
                px: 2.5,
                py: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography variant="subtitle1" sx={{ color: 'text.primary' }}>
                Top Products
              </Typography>
              <Button
                size="small"
                endIcon={<ArrowForwardIcon />}
                sx={{ color: 'primary.main', fontWeight: 600 }}
              >
                View All
              </Button>
            </Box>
            <Divider />
            <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
              {TOP_PRODUCTS.map((product, index) => (
                <Box key={product.name}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 0.75 }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 1.5,
                        bgcolor: index === 0 ? 'warning.main' : index === 1 ? 'primary.light' : 'grey.200',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 800,
                          color: index < 2 ? 'white' : 'text.secondary',
                          fontSize: '0.75rem',
                        }}
                      >
                        {index + 1}
                      </Typography>
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 0.25 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }} noWrap>
                          {product.name}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: 'secondary.main', ml: 1, flexShrink: 0 }}>
                          {product.revenue}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {product.category} · {product.sold} sold
                        </Typography>
                        <Typography variant="caption" sx={{ color: product.stock < 20 ? 'error.main' : 'text.secondary', fontWeight: product.stock < 20 ? 600 : 400 }}>
                          {product.stock} in stock
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={product.progress}
                        sx={{
                          height: 4,
                          borderRadius: 2,
                          bgcolor: 'grey.100',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 2,
                            bgcolor: index === 0 ? 'warning.main' : index === 1 ? 'primary.light' : 'secondary.main',
                          },
                        }}
                      />
                    </Box>
                  </Box>
                  {index < TOP_PRODUCTS.length - 1 && <Divider />}
                </Box>
              ))}
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Summary footer cards */}
      <Grid container spacing={2} sx={{ mt: 0 }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PointOfSaleIcon sx={{ color: 'white' }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ color: 'text.primary', lineHeight: 1.2 }}>
                    $3,240
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Cash collected today
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: 'warning.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <InventoryIcon sx={{ color: 'white' }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ color: 'text.primary', lineHeight: 1.2 }}>
                    12 Items
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Low stock alerts
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: 'secondary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PeopleIcon sx={{ color: 'white' }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ color: 'text.primary', lineHeight: 1.2 }}>
                    284
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    Total customers
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
