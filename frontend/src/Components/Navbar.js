import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logo from "./images/IMG-20251008-WA0008logo0.png";
import {
  faHouse,
  faUmbrellaBeach,
  faGlobe,
  faHandshake,
  faUser,
  faBars,
  faXmark,
  faChevronDown,
  faCalendarCheck,
  faReceipt,
  faFileInvoiceDollar,
  faCalendarAlt,
  faArrowUp,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({
  onLoginClick,
  onPartnerClick,
  setActiveSection,
  user,
  onLogout,
  admin,
  onAdminLogout,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const navigate = useNavigate();
  const userMenuRef = useRef(null);

  // State for dropdown menus
  const [showBuildNow, setShowBuildNow] = useState(false);
  const [showEstimators, setShowEstimators] = useState(false);
  const buildNowTimeoutRef = useRef(null);
  const estimatorsTimeoutRef = useRef(null);

  // --- Helper to get user display name ---
  const getDisplayName = (u) => {
    if (!u) return null;
    if (u.first_name?.trim()) return u.first_name;
    if (u.name?.trim()) return u.name.split(" ")[0];
    if (u.email) return u.email.split("@")[0];
    return "User";
  };
  const displayName = getDisplayName(user);

  // --- Helper to get admin display name ---
  const getAdminDisplayName = (admin) => {
    if (!admin) return null;
    return admin.name || admin.email?.split('@')[0];
  };
  const adminDisplayName = getAdminDisplayName(admin);

  // --- Close user menu if clicked outside ---
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- Handle Back to Top button visibility ---
  useEffect(() => {
    const handleScroll = () => {
      // Get the navbar element position
      const navbar = document.getElementById('main-navbar');
      if (navbar) {
        const navbarRect = navbar.getBoundingClientRect();
        // Show button when navbar is completely out of view (scrolled past)
        if (navbarRect.bottom < 0) {
          setShowBackToTop(true);
        } else {
          setShowBackToTop(false);
        }
      }
    };

    // Check on mount
    handleScroll();

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Scroll to top function ---
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // --- Navigation handlers ---
  const handleHomeClick = () => {
    setActiveSection("home");
    setShowMenu(false);
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMyBookings = () => {
    setShowUserMenu(false);
    setShowMenu(false);
    navigate("/mybookings");
  };

  const handleAdminDashboard = () => {
    setShowUserMenu(false);
    setShowMenu(false);
    navigate("/admin/dashboard");
  };

  // --- Logout handler for regular users ---
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("authToken") || (user && user.token);
      
      const response = await fetch("http://127.0.0.1:3000/api/v1/logout", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token ? `Bearer ${token}` : "",
        },
      });

      localStorage.removeItem("user");
      localStorage.removeItem("authToken");
      
      window.dispatchEvent(new CustomEvent('userLoggedOut'));
      
      if (typeof onLogout === "function") {
        onLogout();
      }
      
      setShowUserMenu(false);
      setShowMenu(false);
      
      console.log("Logout successful");
      alert("✅ Logged out successfully!");
      navigate("/");

    } catch (error) {
      console.error("Logout error:", error);
      localStorage.removeItem("user");
      localStorage.removeItem("authToken");
      window.dispatchEvent(new CustomEvent('userLoggedOut'));
      
      if (typeof onLogout === "function") {
        onLogout();
      }
      setShowUserMenu(false);
      setShowMenu(false);
      
      alert("✅ Logged out successfully!");
      navigate("/");
    }
  };

  // --- Admin logout handler ---
  const handleAdminLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    localStorage.removeItem("adminRole");
    localStorage.removeItem("adminName");
    
    if (typeof onAdminLogout === "function") {
      onAdminLogout();
    }
    setShowUserMenu(false);
    setShowMenu(false);
    alert("✅ Admin logged out successfully!");
    navigate("/");
  };

  // Dropdown handlers with delay
  const handleBuildNowMouseEnter = () => {
    if (buildNowTimeoutRef.current) clearTimeout(buildNowTimeoutRef.current);
    setShowBuildNow(true);
  };

  const handleBuildNowMouseLeave = () => {
    buildNowTimeoutRef.current = setTimeout(() => {
      setShowBuildNow(false);
    }, 200);
  };

  const handleEstimatorsMouseEnter = () => {
    if (estimatorsTimeoutRef.current) clearTimeout(estimatorsTimeoutRef.current);
    setShowEstimators(true);
  };

  const handleEstimatorsMouseLeave = () => {
    estimatorsTimeoutRef.current = setTimeout(() => {
      setShowEstimators(false);
    }, 200);
  };

  // Cleanup timeouts
  useEffect(() => {
    return () => {
      if (buildNowTimeoutRef.current) clearTimeout(buildNowTimeoutRef.current);
      if (estimatorsTimeoutRef.current) clearTimeout(estimatorsTimeoutRef.current);
    };
  }, []);

  // Navigation handlers for dropdown items
  const handleBuildNowItemClick = (path) => {
    setShowBuildNow(false);
    setShowMenu(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEstimatorItemClick = (path) => {
    setShowEstimators(false);
    setShowMenu(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePortfolioClick = () => {
    setShowMenu(false);
    navigate("/portfolio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAboutClick = () => {
    setShowMenu(false);
    navigate("/about");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBlogClick = () => {
    setShowMenu(false);
    navigate("/blog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRequestEstimate = () => {
    setShowMenu(false);
    navigate("/request-estimate");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScheduleConsultation = () => {
    setShowMenu(false);
    navigate("/schedule-consultation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* ================= BACK TO TOP BUTTON ================= */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 left-8 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#FF9306] text-black shadow-lg hover:bg-[#e68400] hover:scale-110 transition-all duration-300 ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <FontAwesomeIcon icon={faArrowUp} className="text-xl" />
      </button>

      {/* ================= MAIN NAVBAR ================= */}
      <div id="main-navbar" className="w-full bg-transparent">
        
        {/* ===================== CLEAR NAVBAR ===================== */}
        <div className="mx-auto mt-1 w-[96%] max-w-[1550px] rounded-lg bg-white/10 backdrop-blur-md">

          <div className="flex h-[88px] items-center justify-between px-4 sm:px-8 lg:px-10">

            {/* ================= LOGO ================= */}
            <div className="flex items-center shrink-0">
              <Link
                to="/"
                className="flex items-center gap-4 group"
                onClick={() => {
                  setActiveSection("home");
                  setShowMenu(false);
                }}
              >
                <img
                  src={logo}
                  alt="Tibos Logo"
                  className="h-12 sm:h-16 w-auto object-contain transition duration-300 group-hover:scale-105"
                />

                {/* <div className="hidden sm:block leading-tight">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-[#FF6A00]">
                    TIBOS
                  </h2>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[3px] sm:tracking-[4px] text-black/60">
                    Limited
                  </p>
                </div> */}
              </Link>
            </div>

            {/* ================= DESKTOP NAVIGATION ================= */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium text-[14px] xl:text-[15px] text-black">

              {/* Build Now */}
              <div
                className="relative"
                onMouseEnter={handleBuildNowMouseEnter}
                onMouseLeave={handleBuildNowMouseLeave}
              >
                <button className="relative py-2 transition-all duration-300 text-black hover:text-black/70 group">
                  Build Now
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
                </button>

                {showBuildNow && (
                  <div className="absolute left-0 top-[58px] w-72 rounded-lg bg-white border border-gray-200 p-3 shadow-xl z-50">
                    {[
                      { path: "/rural-investments", label: "Rural Investments" },
                      { path: "/urban-investments", label: "Urban Investments" },
                      { path: "/backyard-renaissance", label: "Backyard Renaissance" },
                      { path: "/joint-venture", label: "Joint Venture Development" },
                      { path: "/nmtp", label: "Nunua Materials Tujenge Pamoja" },
                      { path: "/spi", label: "Small Parks Initiative" },
                    ].map((item) => (
                      <div
                        key={item.path}
                        onClick={() => handleBuildNowItemClick(item.path)}
                        className="cursor-pointer rounded-lg px-4 py-3 transition-all duration-300 hover:bg-gray-100 text-black"
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Estimators */}
              <div
                className="relative"
                onMouseEnter={handleEstimatorsMouseEnter}
                onMouseLeave={handleEstimatorsMouseLeave}
              >
                <button className="relative py-2 transition-all duration-300 text-black hover:text-black/70 group">
                  Building Costs
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
                </button>

                {showEstimators && (
                  <div className="absolute left-0 top-[58px] w-80 rounded-lg bg-white border border-gray-200 p-3 shadow-xl z-50">
                    {[
                      { path: "/maisonette-cost", label: "Maisonette Cost Distribution" },
                      { path: "/52-week-challenge", label: "52 Week Housing Challenge" },
                      { path: "/perimeter-wall-calculator", label: "Perimeter Wall Calculator" },
                    ].map((item) => (
                      <div
                        key={item.path}
                        onClick={() => handleEstimatorItemClick(item.path)}
                        className="cursor-pointer rounded-lg px-4 py-3 transition-all duration-300 hover:bg-gray-100 text-black"
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {[
                { label: "Portfolio", action: handlePortfolioClick },
                { label: "About Us", action: handleAboutClick },
                { label: "Blog", action: handleBlogClick },
              ].map((item) => (
                <div
                  key={item.label}
                  onClick={item.action}
                  className="cursor-pointer relative py-2 transition-all duration-300 text-black hover:text-black/70 group"
                >
                  {item.label}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
                </div>
              ))}
            </div>

            {/* ================= RIGHT ACTIONS ================= */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Request Estimate */}
              <button
                onClick={handleRequestEstimate}
                className="group flex items-center gap-4 rounded-lg bg-black px-4 xl:px-6 py-3 text-white transition-all duration-300 hover:bg-gray-900"
              >
                <div className="flex h-10 w-10 xl:h-11 xl:w-11 items-center justify-center rounded-lg bg-black text-white">
                  <FontAwesomeIcon icon={faFileInvoiceDollar} className="text-sm xl:text-base" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[9px] xl:text-[10px] uppercase tracking-[2px] xl:tracking-[3px] text-white/60">
                    Request
                  </p>
                  <p className="text-xs xl:text-sm font-semibold uppercase tracking-wide">
                    Estimate
                  </p>
                </div>
              </button>

              {/* Schedule Consultation */}
              <button
                onClick={handleScheduleConsultation}
                className="group flex items-center gap-4 rounded-lg bg-[#FF6A00] px-4 xl:px-6 py-3 text-white transition-all duration-300 hover:bg-[#FF9306]"
              >
                <div className="flex h-10 w-10 xl:h-11 xl:w-11 items-center justify-center rounded-lg bg-[#FF6A00]  text-black">
                  <FontAwesomeIcon icon={faCalendarAlt} className="text-sm xl:text-base" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[9px] xl:text-[10px] uppercase tracking-[2px] xl:tracking-[3px] text-black">
                    Schedule
                  </p>
                  <p className="text-xs xl:text-sm font-semibold uppercase tracking-wide">
                    Consultation
                  </p>
                </div>
              </button>

              {/* User Menu */}
              {(user || admin) && (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 rounded-lg bg-white/10 backdrop-blur-sm px-3 xl:px-4 py-2 text-black hover:bg-white/20 transition-all duration-300"
                  >
                    <div className="h-8 w-8 xl:h-9 xl:w-9 rounded-lg bg-black flex items-center justify-center text-white font-bold text-sm">
                      {admin ? adminDisplayName?.[0]?.toUpperCase() : displayName?.[0]?.toUpperCase()}
                    </div>
                    <span className="text-xs xl:text-sm font-medium text-black truncate max-w-[60px] xl:max-w-[100px]">
                      {admin ? adminDisplayName : displayName}
                    </span>
                    <FontAwesomeIcon icon={faChevronDown} className="text-xs text-black/50" />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-3 w-56 rounded-lg bg-white border border-gray-200 p-2 shadow-xl z-50">
                      {admin ? (
                        <>
                          <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100">
                            Admin Panel
                          </div>
                          <div
                            onClick={handleAdminDashboard}
                            className="cursor-pointer rounded-lg px-4 py-3 text-black hover:bg-gray-100 transition-all duration-300"
                          >
                            Dashboard
                          </div>
                          <div
                            onClick={handleAdminLogout}
                            className="cursor-pointer rounded-lg px-4 py-3 text-red-500 hover:bg-red-50 transition-all duration-300"
                          >
                            Logout
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100">
                            Signed in as <span className="text-black">{displayName}</span>
                          </div>
                          <div
                            onClick={handleMyBookings}
                            className="cursor-pointer rounded-lg px-4 py-3 text-black hover:bg-gray-100 transition-all duration-300"
                          >
                            My Bookings
                          </div>
                          <div
                            onClick={handleLogout}
                            className="cursor-pointer rounded-lg px-4 py-3 text-red-500 hover:bg-red-50 transition-all duration-300"
                          >
                            Logout
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button - Orange background with full rounded */}
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#FF9306] lg:hidden hover:bg-[#e68400] transition-all duration-300 shadow-lg"
            >
              <FontAwesomeIcon
                icon={showMenu ? faXmark : faBars}
                className="text-lg sm:text-xl text-black"
              />
            </button>
          </div>
        </div>

        {/* MOBILE MENU CONTENT */}
        {showMenu && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md mx-auto w-[96%] max-w-[1550px] rounded-b-lg mt-0.5">
            <div className="flex flex-col p-6 space-y-4">
              {/* Build Now Mobile Section */}
              <div className="flex flex-col space-y-2">
                <button 
                  onClick={() => setShowBuildNow(!showBuildNow)}
                  className="flex items-center justify-between text-black hover:text-black/70 font-medium py-2 transition-colors duration-300"
                >
                  <span>Build Now</span>
                  <FontAwesomeIcon icon={faChevronDown} className={`text-black/50 transition-transform duration-300 ${showBuildNow ? 'rotate-180' : ''}`} />
                </button>
                {showBuildNow && (
                  <div className="pl-4 space-y-2 border-l-2 border-black">
                    {[
                      { path: "/rural-investments", label: "Rural Investments" },
                      { path: "/urban-investments", label: "Urban Investments" },
                      { path: "/backyard-renaissance", label: "Backyard Renaissance" },
                      { path: "/joint-venture", label: "Joint Venture Development" },
                      { path: "/nmtp", label: "NMTP" },
                      { path: "/spi", label: "SPI" },
                    ].map((item) => (
                      <div 
                        key={item.path}
                        onClick={() => handleBuildNowItemClick(item.path)} 
                        className="hover:text-black/70 cursor-pointer py-2 text-black hover:pl-2 transition-all duration-300"
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Estimators Mobile Section */}
              <div className="flex flex-col space-y-2">
                <button 
                  onClick={() => setShowEstimators(!showEstimators)}
                  className="flex items-center justify-between text-black hover:text-black/70 font-medium py-2 transition-colors duration-300"
                >
                  <span>Building Costs</span>
                  <FontAwesomeIcon icon={faChevronDown} className={`text-black/50 transition-transform duration-300 ${showEstimators ? 'rotate-180' : ''}`} />
                </button>
                {showEstimators && (
                  <div className="pl-4 space-y-2 border-l-2 border-black">
                    {[
                      { path: "/maisonette-cost", label: "Maisonette Cost" },
                      { path: "/52-week-challenge", label: "52 Week Challenge" },
                      { path: "/perimeter-wall-calculator", label: "Perimeter Wall" },
                    ].map((item) => (
                      <div 
                        key={item.path}
                        onClick={() => handleEstimatorItemClick(item.path)} 
                        className="hover:text-black/70 cursor-pointer py-2 text-black hover:pl-2 transition-all duration-300"
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {[
                { label: "Portfolio", action: handlePortfolioClick },
                { label: "About Us", action: handleAboutClick },
                { label: "Blog", action: handleBlogClick },
              ].map((item) => (
                <div 
                  key={item.label}
                  onClick={item.action} 
                  className="hover:text-black/70 cursor-pointer font-medium py-2 text-black transition-colors duration-300"
                >
                  {item.label}
                </div>
              ))}

              {/* Mobile Action Buttons */}
              <div className="flex pt-4 gap-3 border-t border-gray-200">
                <button 
                  onClick={handleRequestEstimate}
                  className="flex flex-col items-center justify-center bg-black px-4 py-3 rounded-lg flex-1 hover:bg-gray-800 transition-all duration-300"
                >
                  <FontAwesomeIcon icon={faFileInvoiceDollar} className="text-xl mb-2 text-white" />
                  <span className="text-xs font-semibold tracking-wide text-white">REQUEST</span>
                  <span className="text-xs font-semibold tracking-wide text-white">ESTIMATE</span>
                </button>

                <button 
                  onClick={handleScheduleConsultation}
                  className="flex flex-col items-center justify-center bg-black px-4 py-3 rounded-lg flex-1 hover:bg-gray-800 transition-all duration-300"
                >
                  <FontAwesomeIcon icon={faCalendarAlt} className="text-xl mb-2 text-white" />
                  <span className="text-xs font-semibold tracking-wide text-white">SCHEDULE</span>
                  <span className="text-xs font-semibold tracking-wide text-white">CONSULTATION</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}