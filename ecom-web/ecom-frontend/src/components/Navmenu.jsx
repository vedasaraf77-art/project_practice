import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Avatar,
  Typography,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";

const settings = ["Profile", "Account", "Dashboard", "Logout"];

const Navmenu = () => {
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [initials, setInitials] = useState("");
  const [userName, setUserName] = useState("");
  

  /* ─────────────────────────────
   * Pull user info from localStorage
   * ───────────────────────────── */
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        const user = JSON.parse(stored);
        setUserName(user?.name || "");

        /*  Two-letter initials  */
        const two = user?.name
          ? user.name
              .split(" ") // ['Vedanti', 'Mahesh', 'Saraf']
              .filter(Boolean) // safety
              .slice(0, 2) // first + second word
              .map((word) => word[0])
              .join("")
              .toUpperCase()
          : "";
        setInitials(two); // 'VM'
      } catch (e) {
        console.error("Bad user JSON", e);
      }
    }
  }, []);

  /* Handlers */
  const handleOpenNavMenu = (e) => setAnchorElNav(e.currentTarget);
  const handleOpenUserMenu = (e) => setAnchorElUser(e.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleMenuItemClick = (setting) => {
    handleCloseUserMenu();

    switch (setting) {
      case "Logout":
        handleLogout();
        break;
      case "Profile":
        navigate("/profile");
        break;
      case "Account":
        navigate("/account");
        break;
      case "Dashboard":
        navigate("/dashboard");
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    try {
      // Clear user data from localStorage
      localStorage.removeItem("user");

      // Clear any other stored tokens or data if needed
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");

      // Reset component state
      setInitials("");
      setUserName("");

      // Redirect to login page
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Error during logout:", error);
      // Still redirect to login even if there's an error
      navigate("/login", { replace: true });
    }
  };

  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/*  Brand  */}
          <Typography
            variant="h6"
            noWrap
            component={Link}
           to="/dashboard" 
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontWeight: 700,
              letterSpacing: ".3rem",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            Vastram
          </Typography>

          {/*  Mobile burger icon  */}
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton color="inherit" onClick={handleOpenNavMenu}>
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
              transformOrigin={{ vertical: "top", horizontal: "left" }}
            >
              {/* mobile menu items … */}
            </Menu>
          </Box>

          {/*  Mobile brand  */}
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="/dashboard"
            sx={{
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            Vastram
          </Typography>

          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate("/add-product")}
            sx={{ display: { xs: "none", md: "block" }, mr: 2 }}
          >
            Add Product
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate("/add-category")}
            sx={{ display: { xs: "none", md: "block" }, mr: 2 }}
          >
            Add Category
          </Button>

          {/*  Spacer  */}
          <Box sx={{ flexGrow: 1 }} />

          {/*  User info and avatar  */}
          {userName && (
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                mr: 2,
              }}
            >
              <Typography variant="body1" sx={{ color: "inherit" }}>
                Welcome, {userName.split(" ")[0]}
              </Typography>
            </Box>
          )}

          {/*  Avatar with user initials  */}
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar sx={{ bgcolor: "#1976d2", color: "#fff" }}>
                  {initials || "?"}
                </Avatar>
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              {settings.map((setting) => (
                <MenuItem
                  key={setting}
                  onClick={() => handleMenuItemClick(setting)}
                  sx={{
                    color: setting === "Logout" ? "error.main" : "inherit",
                    "&:hover": {
                      backgroundColor:
                        setting === "Logout" ? "error.light" : "action.hover",
                    },
                  }}
                >
                  <Typography textAlign="center">{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navmenu;
