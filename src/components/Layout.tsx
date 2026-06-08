import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Badge from '@mui/material/Badge';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

import HomeIcon from '@mui/icons-material/Home';
import InventoryIcon from '@mui/icons-material/Inventory2';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import NotificationsIcon from '@mui/icons-material/Notifications';
import BarChartIcon from '@mui/icons-material/BarChart';
import PeopleIcon from '@mui/icons-material/People';
import SettingsIcon from '@mui/icons-material/Settings';
import StorefrontIcon from '@mui/icons-material/Storefront';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

const DRAWER_WIDTH = 260;

const NAV_ITEMS = [
  { label: 'Home', icon: <HomeIcon />, key: 'home' },
  { label: 'Products', icon: <InventoryIcon />, key: 'products' },
  { label: 'Sell', icon: <PointOfSaleIcon />, key: 'sell' },
  { label: 'Orders', icon: <ShoppingCartIcon />, key: 'orders' },
  { label: 'Cash', icon: <AccountBalanceWalletIcon />, key: 'cash' },
  { label: 'More', icon: <MoreHorizIcon />, key: 'more' },
];

const SIDEBAR_SECTIONS = [
  {
    title: 'Main',
    items: [
      { label: 'Dashboard', icon: <HomeIcon />, key: 'home' },
      { label: 'Products', icon: <InventoryIcon />, key: 'products' },
      { label: 'Sell / POS', icon: <PointOfSaleIcon />, key: 'sell' },
      { label: 'Orders', icon: <ShoppingCartIcon />, key: 'orders' },
      { label: 'Cash Register', icon: <AccountBalanceWalletIcon />, key: 'cash' },
    ],
  },
  {
    title: 'Manage',
    items: [
      { label: 'Customers', icon: <PeopleIcon />, key: 'customers' },
      { label: 'Discounts', icon: <LocalOfferIcon />, key: 'discounts' },
      { label: 'Reports', icon: <BarChartIcon />, key: 'reports' },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Settings', icon: <SettingsIcon />, key: 'settings' },
    ],
  },
];

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  onPageChange: (page: string) => void;
}

export default function Layout({ children, activePage, onPageChange }: LayoutProps) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const [mobileNavValue, setMobileNavValue] = useState(0);

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Brand header */}
      <Box
        sx={{
          px: 2.5,
          py: 2.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: 2,
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <StorefrontIcon sx={{ color: 'white', fontSize: 22 }} />
        </Box>
        <Box>
          <Typography variant="subtitle1" sx={{ color: 'text.primary', lineHeight: 1.2 }}>
            ShopMaster
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            POS & Management
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mx: 2, mb: 1 }} />

      {/* Nav sections */}
      <Box sx={{ flex: 1, overflowY: 'auto', px: 1.5, py: 0.5 }}>
        {SIDEBAR_SECTIONS.map((section) => (
          <Box key={section.title} sx={{ mb: 1.5 }}>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                px: 1,
                mb: 0.5,
                display: 'block',
              }}
            >
              {section.title}
            </Typography>
            <List dense disablePadding>
              {section.items.map((item) => {
                const isActive = activePage === item.key;
                return (
                  <ListItem key={item.key} disablePadding sx={{ mb: 0.25 }}>
                    <ListItemButton
                      onClick={() => onPageChange(item.key)}
                      sx={{
                        py: 1,
                        px: 1.5,
                        borderRadius: 2,
                        bgcolor: isActive ? 'primary.main' : 'transparent',
                        color: isActive ? 'primary.contrastText' : 'text.secondary',
                        '&:hover': {
                          bgcolor: isActive ? 'primary.dark' : 'action.hover',
                        },
                        transition: theme.transitions.create(['background-color', 'color'], {
                          duration: theme.transitions.duration.shorter,
                        }),
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 36,
                          color: isActive ? 'primary.contrastText' : 'text.secondary',
                        }}
                      >
                        {item.icon}
                      </ListItemIcon>
                      <ListItemText
                        primary={item.label}
                        slotProps={{
                          primary: {
                            variant: 'body2',
                            fontWeight: isActive ? 700 : 400,
                          },
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Box>
        ))}
      </Box>

      <Divider sx={{ mx: 2 }} />

      {/* User profile */}
      <Box sx={{ px: 2, py: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar
          sx={{
            width: 36,
            height: 36,
            bgcolor: 'secondary.main',
            fontSize: '0.875rem',
            fontWeight: 700,
          }}
        >
          JD
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }} noWrap>
            John Doe
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
            Store Manager
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Desktop Sidebar */}
      {isDesktop && (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              borderRight: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      {/* Main content area */}
      <Box
        component="main"
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          pb: { xs: 7, md: 0 },
        }}
      >
        {/* Mobile top AppBar */}
        {!isDesktop && (
          <AppBar
            position="sticky"
            elevation={0}
            sx={{
              bgcolor: 'background.paper',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Toolbar>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 1.5,
                  bgcolor: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 1.5,
                }}
              >
                <StorefrontIcon sx={{ color: 'white', fontSize: 18 }} />
              </Box>
              <Typography
                variant="h6"
                sx={{ flex: 1, color: 'text.primary', fontWeight: 700, fontSize: '1.1rem' }}
              >
                ShopMaster
              </Typography>
              <IconButton size="small" sx={{ color: 'text.secondary' }}>
                <Badge badgeContent={3} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: 'secondary.main',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  ml: 1,
                }}
              >
                JD
              </Avatar>
            </Toolbar>
          </AppBar>
        )}

        {/* Page content */}
        <Box sx={{ flex: 1, overflow: 'auto' }}>
          {children}
        </Box>
      </Box>

      {/* Mobile Bottom Navigation */}
      {!isDesktop && (
        <Paper
          sx={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: theme.zIndex.appBar,
            borderRadius: 0,
            borderTop: '1px solid',
            borderColor: 'divider',
          }}
          elevation={0}
        >
          <BottomNavigation
            showLabels
            value={mobileNavValue}
            onChange={(_event, newValue: number) => {
              setMobileNavValue(newValue);
              onPageChange(NAV_ITEMS[newValue].key);
            }}
            sx={{
              bgcolor: 'background.paper',
              '& .MuiBottomNavigationAction-root': {
                minWidth: 0,
                color: 'text.secondary',
                '&.Mui-selected': {
                  color: 'primary.main',
                },
              },
              '& .MuiBottomNavigationAction-label': {
                fontSize: '0.65rem',
                fontWeight: 600,
              },
            }}
          >
            {NAV_ITEMS.map((item) => (
              <BottomNavigationAction
                key={item.key}
                label={item.label}
                icon={item.icon}
              />
            ))}
          </BottomNavigation>
        </Paper>
      )}
    </Box>
  );
}
