import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Typewriter } from 'react-simple-typewriter';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../LanguageSwitcher';
import {
    FaPhoneAlt,
    FaAmbulance,
    FaEnvelope,
    FaMapMarkerAlt,
    FaFacebookF,
    FaBars,
    FaTimes,
    FaBullhorn,
    FaCalendarCheck,
    FaChevronDown,
    FaFileDownload
} from 'react-icons/fa';

const API_BASE_URL = process.env.REACT_APP_API_URL || "/api";

const Header = () => {
    const { t, i18n } = useTranslation();
    const location = useLocation();
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
    const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);
    const [dynamicDepartments, setDynamicDepartments] = useState([]);

    const aboutDropdownItems = [
        { label: t("whoWeAre"), link: "/about/who-we-are" },
        { label: t("executiveCommittee"), link: "/about/executive-committee" },
        { label: t("messageChairman"), link: "/about/message-of-chairman" },
        { label: t("journey"), link: "/about/journey" },
        { label: t("visionMission"), link: "/about/vision-and-mission" },
    ];

    // API থেকে ডায়নামিকভাবে সব ডিপার্টমেন্ট লোড করা
    useEffect(() => {
        const controller = new AbortController();
        const fetchDepartments = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/departments/`, { signal: controller.signal });
                if (res.ok) {
                    const data = await res.json();
                    const list = Array.isArray(data) ? data : (data.results || []);
                    setDynamicDepartments(list);
                }
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error("Failed to load header departments:", err);
                }
            }
        };
        fetchDepartments();
        return () => controller.abort();
    }, []);

    // ভাষা অনুযায়ী ডিপার্টমেন্টের নাম দেখানো
    const getDeptName = (dept) => {
        if (i18n.language === 'bn') {
            return dept.name_bn || dept.name_en || dept.name || '';
        }
        return dept.name_en || dept.name_bn || dept.name || '';
    };

    return (
        <header style={{ position: 'sticky', top: 0, zIndex: 1000, backgroundColor: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>

            <style>{`
        @keyframes marqueeAnimation {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .marquee-hover-pause:hover {
          animation-play-state: paused !important;
        }

        .appointment-box-btn {
          background-color: #0046AD !important;
          color: #ffffff !important;
          border: 2px solid #0046AD;
          padding: 0.53rem 1.2rem !important;
          border-radius: 6px;
          font-weight: 700 !important;
          display: inline-flex !important;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 12px rgba(0, 70, 173, 0.25);
          transition: transform 0.2s ease, box-shadow 0.2s ease !important;
          text-decoration: none;
          white-space: nowrap;
        }
        .appointment-box-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 15px rgba(0, 70, 173, 0.35);
        }

        .report-box-btn {
          background-color: #10B981 !important;
          color: #ffffff !important;
          border: 2px solid #10B981;
          padding: 0.53rem 1.2rem !important;
          border-radius: 6px;
          font-weight: 700 !important;
          display: inline-flex !important;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);
          transition: transform 0.2s ease, box-shadow 0.2s ease !important;
          text-decoration: none;
          white-space: nowrap;
        }
        .report-box-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 15px rgba(16, 185, 129, 0.35);
        }

        .no-top-border,
        .no-top-border::before,
        .no-top-border::after {
          border-top: none !important;
          outline: none !important;
          content: none !important;
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          background-color: #ffffff;
          min-width: 265px;
          max-height: 70vh;
          overflow-y: auto;
          box-shadow: 0 10px 25px rgba(0,0,0,0.12);
          border-radius: 8px;
          padding: 0.5rem 0;
          border-top: 3px solid #0046AD !important;
          z-index: 1000;
          list-style: none;
        }
        .dropdown-item {
          display: block;
          padding: 0.65rem 1.2rem;
          color: #334155 !important;
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }
        .dropdown-item:hover {
          background-color: #f1f5f9;
          color: #0046AD !important;
          padding-left: 1.5rem;
        }
        .dropdown-item-all {
          font-weight: 700 !important;
          color: #0046AD !important;
          background-color: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
          margin-bottom: 4px;
        }

        .mobile-toggle-btn {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          color: #0046AD;
          cursor: pointer;
        }

        @media (max-width: 992px) {
          .mobile-toggle-btn {
            display: block !important;
          }
          .nav-center-bar {
            display: none;
            width: 100%;
            background: #fff;
            padding: 1rem 0;
            box-shadow: 0 10px 15px rgba(0,0,0,0.05);
          }
          .nav-center-bar.mobile-open {
            display: block !important;
          }
          .nav-center-list {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1rem !important;
            padding: 0 1.5rem !important;
          }
          .nav-center-list li {
            width: 100%;
          }
          .dropdown-menu {
            position: relative !important;
            top: 0 !important;
            max-height: none !important;
            box-shadow: none !important;
            border-top: none !important;
            padding-left: 1rem !important;
          }
          .appointment-box-btn, .report-box-btn {
            width: 100%;
            justify-content: center;
          }
          .marquee-container {
            margin: 0.5rem 0 !important;
          }
        }
      `}</style>

            {/* Top Bar Contact & Social */}
            <div
                className="top-bar-bg"
                style={{
                    backgroundColor: '#0046AD',
                    color: '#ffffff',
                    padding: '8px 2rem',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '3rem',
                    flexWrap: 'wrap'
                }}
            >
                <div className="top-info-wrapper" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '2.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaPhoneAlt style={{ fontSize: '1rem' }} /> {t('hotline')}: <strong>01334-931870, 01334-931871</strong>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaAmbulance style={{ fontSize: '1.2rem' }} /> {t('ambulance')}: <strong>+880 1334 931871</strong>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaEnvelope style={{ fontSize: '1rem' }} /> <strong>info@medisonhospital.com</strong>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaMapMarkerAlt style={{ fontSize: '1.1rem' }} /> <strong>{t('address')}</strong>
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <a href="https://web.facebook.com/medisonspecializedhospitalandtraumacentre/" style={{ color: '#ffffff', fontSize: '1.1rem' }} title="Facebook"><FaFacebookF /></a>
                </div>
            </div>

            {/* Main Branding & Running Notice Center Bar */}
            <div className="flex-between" style={{ padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <div className="flex-center" style={{ gap: '0.8rem', minWidth: '200px' }}>
                    <div className="flex-center" style={{ width: '42px', height: '42px', backgroundColor: 'rgba(227, 27, 35, 0.1)', color: '#E31B23', fontSize: '1.6rem', borderRadius: '8px' }}>
                        ➕
                    </div>
                    <div>
                        <h2 style={{ margin: 0, color: '#0046AD', fontSize: '1.6rem', letterSpacing: '1px' }}>MEDISON</h2>
                        <p style={{ margin: '2px 0 0 0', color: '#E31B23', fontWeight: 600, fontSize: '0.8rem' }}>
                            <Typewriter
                                key={i18n.language}
                                words={[t('specializedHospital'), t('traumaCentre')]}
                                loop={0}
                                cursor
                                cursorStyle="|"
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1500}
                            />
                        </p>
                    </div>
                </div>

                <div
                    className="marquee-container"
                    style={{
                        flex: 1,
                        margin: '0 1.5rem',
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        backgroundColor: '#F2F7FA',
                        padding: '8px 15px',
                        borderRadius: '20px',
                        border: '1px solid #E3EBF3'
                    }}
                >
                    <div
                        className="marquee-hover-pause"
                        style={{
                            display: 'inline-block',
                            whiteSpace: 'nowrap',
                            animation: 'marqueeAnimation 18s linear infinite',
                            color: '#0046AD',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            cursor: 'pointer'
                        }}
                    >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <FaBullhorn style={{ color: '#E31B23' }} />
                            🚨 <strong>{t('latestNotice')}:</strong> {t('noticeText')}
                        </span>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="nav-lang-switcher" style={{ borderTop: 'none' }}>
                        <LanguageSwitcher />
                    </div>

                    <button className="mobile-toggle-btn" onClick={() => setIsMobileOpen(!isMobileOpen)}>
                        {isMobileOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Navigation Bar */}
            <nav className={`nav-center-bar ${isMobileOpen ? 'mobile-open' : ''}`}>
                <ul className="nav-center-list" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', listStyle: 'none', margin: 0, padding: '0 1.5rem' }}>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                        <li className={location.pathname === '/' ? 'active' : ''} onClick={() => setIsMobileOpen(false)}>
                            <Link to="/">{t('home')}</Link>
                        </li>

                        {/* About Us Menu with Dropdown */}
                        <li
                            className={`no-top-border ${location.pathname.startsWith('/about') ? 'active' : ''}`}
                            style={{ position: 'relative', cursor: 'pointer', borderTop: 'none' }}
                            onMouseEnter={() => setAboutDropdownOpen(true)}
                            onMouseLeave={() => setAboutDropdownOpen(false)}
                        >
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', borderTop: 'none' }}>
                                {t('aboutUs')} <FaChevronDown size={11} style={{ transition: '0.3s', transform: aboutDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                            </span>

                            {aboutDropdownOpen && (
                                <div className="dropdown-menu">
                                    {aboutDropdownItems.map((item, index) => (
                                        <Link
                                            key={index}
                                            to={item.link}
                                            className="dropdown-item"
                                            onClick={() => {
                                                setAboutDropdownOpen(false);
                                                setIsMobileOpen(false);
                                            }}
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </li>

                        {/* Dynamic Departments Dropdown */}
                        <li
                            className={`no-top-border ${location.pathname.startsWith('/departments') ? 'active' : ''}`}
                            style={{ position: 'relative', cursor: 'pointer', borderTop: 'none' }}
                            onMouseEnter={() => setDeptDropdownOpen(true)}
                            onMouseLeave={() => setDeptDropdownOpen(false)}
                        >
                            <Link 
                                to="/departments?dept=all" 
                                onClick={() => {
                                    setDeptDropdownOpen(false);
                                    setIsMobileOpen(false);
                                }}
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', borderTop: 'none', textDecoration: 'none', color: 'inherit' }}
                            >
                                {t('departments')} <FaChevronDown size={11} style={{ transition: '0.3s', transform: deptDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                            </Link>

                            {deptDropdownOpen && (
                                <div className="dropdown-menu">
                                    {/* সকল বিভাগ / All Departments অপশন */}
                                    <Link
                                        to="/departments?dept=all"
                                        className="dropdown-item dropdown-item-all"
                                        onClick={() => {
                                            setDeptDropdownOpen(false);
                                            setIsMobileOpen(false);
                                        }}
                                    >
                                        {i18n.language === 'bn' ? 'সকল বিভাগ (All Departments)' : 'All Departments (সকল বিভাগ)'}
                                    </Link>

                                    {/* নির্দিষ্ট ডিপার্টমেন্টে ক্লিক করলে শুধু ওই ডিপার্টমেন্টই ওপেন হবে */}
                                    {dynamicDepartments.map((dept) => (
                                        <Link
                                            key={dept.id}
                                            to={`/departments?dept=${dept.id}`}
                                            className="dropdown-item"
                                            onClick={() => {
                                                setDeptDropdownOpen(false);
                                                setIsMobileOpen(false);
                                            }}
                                        >
                                            {getDeptName(dept)}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </li>

                        <li className={location.pathname === '/services' ? 'active' : ''} onClick={() => setIsMobileOpen(false)}>
                            <Link to="/services">{t('services')}</Link>
                        </li>
                        <li className={location.pathname === '/doctors' ? 'active' : ''} onClick={() => setIsMobileOpen(false)}>
                            <Link to="/doctors">{t('doctors')}</Link>
                        </li>
                        <li className={location.pathname === '/tests' ? 'active' : ''} onClick={() => setIsMobileOpen(false)}>
                            <Link to="/tests">{t('tests')}</Link>
                        </li>
                    </div>

                    {/* Right Side Buttons: Appointment & Download Report */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                        <li onClick={() => setIsMobileOpen(false)}>
                            <Link to="/take-appointment" className="appointment-box-btn">
                                <FaCalendarCheck /> {t('takeAppointment')}
                            </Link>
                        </li>

                        <li onClick={() => setIsMobileOpen(false)}>
                            <Link to="/download-report" className="report-box-btn">
                                <FaFileDownload /> {t('downloadReport') || (i18n.language === 'bn' ? 'ডাউনলোড রিপোর্ট' : 'Download Report')}
                            </Link>
                        </li>
                    </div>

                </ul>
            </nav>
        </header>
    );
};

export default Header;