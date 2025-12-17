import { DownOutlined, UpOutlined } from "@ant-design/icons";
import { Box, Button } from "@mui/material";
import React, { useState } from "react";

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          display: "flex",
          flexDirection: "column",
          top: 0,
          left: 0,
          zIndex: 101,
          width: "100%",
          backgroundColor: "white",
          boxSizing: "border-box",
        }}
      >
        <Box
          className="header-top-container"
          sx={{
            width: "100%",
            position: "relative",
            padding: { xs: "13px 20px", lg: "15px 20px" },
            height: { xs: "56px", lg: "72px" },
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxSizing: "border-box",
          }}
        >
          {/* Logo */}
          <Box
            className="super-header__logo"
            sx={{
              width: { xs: "87px", lg: "120px" },
              height: { xs: "30px", lg: "42px" },
              flexShrink: 0,
              position: { xs: "static", lg: "absolute" },
              left: { lg: "40px" },
            }}
          >
            <img
              src="/images/logo_vespa_superheader.png"
              alt="logo vespa"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </Box>

          {/* Desktop Navigation */}
          <Box
            className="super-header_links_container"
            sx={{
              width: "100%",
              display: { xs: "none", lg: "flex" },
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Button
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                backgroundColor: "transparent",
                border: "none",
                minWidth: "160px",
                textAlign: "center",
                whiteSpace: "nowrap",
                color: "black",
                textTransform: "none",
                padding: "8px 16px",
                "&:hover": {
                  fontWeight: 600,
                  backgroundColor: "transparent",
                },
              }}
            >
              VESPA
            </Button>
            <Button
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                backgroundColor: "transparent",
                border: "none",
                minWidth: "160px",
                textAlign: "center",
                whiteSpace: "nowrap",
                color: "black",
                textTransform: "none",
                padding: "8px 16px",
                "&:hover": {
                  fontWeight: 600,
                  backgroundColor: "transparent",
                },
              }}
            >
              VESPA SIGNATURE
            </Button>
            <Button
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                backgroundColor: "transparent",
                border: "none",
                minWidth: "160px",
                textAlign: "center",
                whiteSpace: "nowrap",
                color: "black",
                textTransform: "none",
                padding: "8px 16px",
                "&:hover": {
                  fontWeight: 600,
                  backgroundColor: "transparent",
                },
              }}
            >
              VESPA ESSENTIALS
            </Button>
            <Button
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                backgroundColor: "transparent",
                border: "none",
                minWidth: "160px",
                textAlign: "center",
                whiteSpace: "nowrap",
                color: "black",
                textTransform: "none",
                padding: "8px 16px",
                "&:hover": {
                  fontWeight: 600,
                  backgroundColor: "transparent",
                },
              }}
            >
              VESPA EXPERIENCE
            </Button>
            <Button
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                backgroundColor: "transparent",
                border: "none",
                minWidth: "160px",
                textAlign: "center",
                whiteSpace: "nowrap",
                color: "black",
                textTransform: "none",
                padding: "8px 16px",
                "&:hover": {
                  fontWeight: 600,
                  backgroundColor: "transparent",
                },
              }}
            >
              VESPA THE EMPTY SPACE
            </Button>
          </Box>

          {/* Mobile Menu Button */}
          <Box
            className="mobile-menu-button"
            onClick={toggleMenu}
            sx={{
              display: { xs: "flex", lg: "none" },
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 600,
              color: "black",
              flexShrink: 0,
              whiteSpace: "nowrap",
              userSelect: "none",
            }}
          >
            Menu
            <Box
              component="span"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                fontSize: "10px",
                fontWeight: 800,
              }}
            >
              {isMenuOpen ? <UpOutlined /> : <DownOutlined />}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <Box
          sx={{
            position: "fixed",
            top: "56px",
            left: 0,
            right: 0,
            zIndex: 100,
            backgroundColor: "#f6f9f9",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            display: { xs: "flex", lg: "none" },
            flexDirection: "column",
            alignItems: "center",
            paddingY: "40px",
            gap: "32px",
            // overflowY: "auto",
          }}
          onClick={toggleMenu}
        >
          <Box
            sx={{
              fontSize: "16px",
              fontWeight: 400,
              color: "black",
              textAlign: "center",
              cursor: "pointer",
              "&:hover": {
                fontWeight: 600,
              },
            }}
          >
            VESPA
          </Box>
          <Box
            sx={{
              fontSize: "16px",
              fontWeight: 400,
              color: "black",
              textAlign: "center",
              cursor: "pointer",
              "&:hover": {
                fontWeight: 600,
              },
            }}
          >
            VESPA SIGNATURE
          </Box>
          <Box
            sx={{
              fontSize: "16px",
              fontWeight: 400,
              color: "black",
              textAlign: "center",
              cursor: "pointer",
              "&:hover": {
                fontWeight: 600,
              },
            }}
          >
            VESPA ESSENTIALS
          </Box>
          <Box
            sx={{
              fontSize: "16px",
              fontWeight: 400,
              color: "black",
              textAlign: "center",
              cursor: "pointer",
              "&:hover": {
                fontWeight: 600,
              },
            }}
          >
            VESPA EXPERIENCES
          </Box>
          <Box
            sx={{
              fontSize: "16px",
              fontWeight: 400,
              color: "black",
              textAlign: "center",
              cursor: "pointer",
              "&:hover": {
                fontWeight: 600,
              },
            }}
          >
            VESPA THE EMPTY SPACE
          </Box>
        </Box>
      )}
    </>
  );
};

export default Home;
