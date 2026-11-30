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
    FaFileDownload,
    FaHospitalAlt,
    FaThLarge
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

    const currentSearchParams = new URLSearchParams(location.search);
    const activeDeptId = currentSearchParams.get('dept');

    return (
        <header style={{ position: 'sticky', top: 0, zIndex: 1000, backgroundColor: '#ffffff', boxShadow: '0 4px 20px rgba(15, 23, 42, 0.06)' }}>

            <style>{`
        @keyframes marqueeAnimation {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .marquee-hover-pause:hover {
          animation-play-state: paused !important;
        }

        .appointment-box-btn {
          background: linear-gradient(135deg, #0046AD 0%, #003580 100%) !important;
          color: #ffffff !important;
          border: none;
          padding: 0.58rem 1.25rem !important;
          border-radius: 8px;
          font-weight: 700 !important;
          font-size: 0.88rem;
          display: inline-flex !important;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 12px rgba(0, 70, 173, 0.25);
          transition: transform 0.2s ease, box-shadow 0.2s ease !important;
          text-decoration: none;
          white-space: nowrap;
        }
        .appointment-box-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 70, 173, 0.35);
        }

        .report-box-btn {
          background: linear-gradient(135deg, #10B981 0%, #059669 100%) !important;
          color: #ffffff !important;
          border: none;
          padding: 0.58rem 1.25rem !important;
          border-radius: 8px;
          font-weight: 700 !important;
          font-size: 0.88rem;
          display: inline-flex !important;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);
          transition: transform 0.2s ease, box-shadow 0.2s ease !important;
          text-decoration: none;
          white-space: nowrap;
        }
        .report-box-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.35);
        }

        .no-top-border,
        .no-top-border::before,
        .no-top-border::after {
          border-top: none !important;
          outline: none !important;
          content: none !important;
        }

        .nav-link-item {
          color: #1e293b;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.92rem;
          padding: 0.65rem 0.2rem;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease;
        }
        .nav-link-item:hover,
        .nav-center-list li.active > a,
        .nav-center-list li.active > span {
          color: #0046AD !important;
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          background-color: #ffffff;
          min-width: 280px;
          max-height: 72vh;
          overflow-y: auto;
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.14);
          border-radius: 12px;
          padding: 0.5rem 0;
          border: 1px solid #e2e8f0;
          border-top: 3px solid #0046AD !important;
          z-index: 1000;
          list-style: none;
        }
        .dropdown-menu::-webkit-scrollbar {
          width: 5px;
        }
        .dropdown-menu::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0.65rem 1.2rem;
          color: #334155 !important;
          text-decoration: none;
          font-size: 0.87rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }
        .dropdown-item:hover {
          background-color: #f1f5f9;
          color: #0046AD !important;
          padding-left: 1.45rem;
        }
        .dropdown-item.active-dept {
          background-color: #eff6ff;
          color: #0046AD !important;
          font-weight: 700;
        }
        .dropdown-item-all {
          font-weight: 800 !important;
          color: #0046AD !important;
          background-color: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
          margin-bottom: 4px;
        }

        .mobile-toggle-btn {
          display: none;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 0.45rem 0.65rem;
          font-size: 1.3rem;
          color: #0046AD;
          cursor: pointer;
        }

        @media (max-width: 992px) {
          .mobile-toggle-btn {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
          }
          .nav-center-bar {
            display: none;
            width: 100%;
            background: #ffffff;
            padding: 1rem 0;
            border-top: 1px solid #f1f5f9;
            box-shadow: 0 15px 25px rgba(0,0,0,0.08);
          }
          .nav-center-bar.mobile-open {
            display: block !important;
          }
          .nav-center-list {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.8rem !important;
            padding: 0 1.5rem !important;
          }
          .nav-center-list li {
            width: 100%;
          }
          .dropdown-menu {
            position: relative !important;
            top: 0 !important;
            max-height: 260px !important;
            box-shadow: none !important;
            border: 1px solid #e2e8f0 !important;
            border-top: 2px solid #0046AD !important;
            margin-top: 0.4rem;
            padding-left: 0.5rem !important;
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
                <div className="top-info-wrapper" style={{ fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '2.2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaPhoneAlt style={{ fontSize: '0.95rem' }} /> {t('hotline')}: <strong>01334-931870, 01334-931871</strong>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaAmbulance style={{ fontSize: '1.15rem' }} /> {t('ambulance')}: <strong>+880 1334 931871</strong>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaEnvelope style={{ fontSize: '0.95rem' }} /> <strong>info@medisonhospital.com</strong>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <FaMapMarkerAlt style={{ fontSize: '1.05rem' }} /> <strong>{t('address')}</strong>
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <a
                        href="https://web.facebook.com/medisonspecializedhospitalandtraumacentre/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#ffffff', fontSize: '1.05rem' }}
                        title="Facebook"
                    >
                        <FaFacebookF />
                    </a>
                </div>
            </div>

            {/* Main Branding & Running Notice Center Bar */}
            <div className="flex-between" style={{ padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: '200px' }}>
                    <div className="flex-center" style={{ width: '44px', height: '44px', backgroundColor: 'rgba(227, 27, 35, 0.1)', color: '#E31B23', fontSize: '1.6rem', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        ➕
                    </div>
                    <div>
                        <h2 style={{ margin: 0, color: '#0046AD', fontSize: '1.6rem', fontWeight: '800', letterSpacing: '1px' }}>MEDISON</h2>
                        <p style={{ margin: '2px 0 0 0', color: '#E31B23', fontWeight: 700, fontSize: '0.8rem' }}>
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
                </Link>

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

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div className="nav-lang-switcher" style={{ borderTop: 'none' }}>
                        <LanguageSwitcher />
                    </div>

                    <button className="mobile-toggle-btn" onClick={() => setIsMobileOpen(!isMobileOpen)} aria-label="Toggle Menu">
                        {isMobileOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Navigation Bar */}
            <nav className={`nav-center-bar ${isMobileOpen ? 'mobile-open' : ''}`} style={{ borderTop: '1px solid #f1f5f9' }}>
                <ul className="nav-center-list" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', listStyle: 'none', margin: 0, padding: '0.35rem 1.5rem' }}>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.6rem', flexWrap: 'wrap' }}>
                        <li className={location.pathname === '/' ? 'active' : ''} onClick={() => setIsMobileOpen(false)}>
                            <Link to="/" className="nav-link-item">{t('home')}</Link>
                        </li>

                        {/* About Us Menu with Dropdown */}
                        <li
                            className={`no-top-border ${location.pathname.startsWith('/about') ? 'active' : ''}`}
                            style={{ position: 'relative', cursor: 'pointer', borderTop: 'none' }}
                            onMouseEnter={() => setAboutDropdownOpen(true)}
                            onMouseLeave={() => setAboutDropdownOpen(false)}
                            onClick={() => setAboutDropdownOpen((prev) => !prev)}
                        >
                            <span className="nav-link-item" style={{ borderTop: 'none' }}>
                                {t('aboutUs')} <FaChevronDown size={11} style={{ transition: '0.25s', transform: aboutDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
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
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                <Link 
                                    to="/departments?dept=all" 
                                    className="nav-link-item"
                                    onClick={() => {
                                        setDeptDropdownOpen(false);
                                        setIsMobileOpen(false);
                                    }}
                                >
                                    {t('departments')}
                                </Link>
                                <span
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setDeptDropdownOpen((prev) => !prev);
                                    }}
                                    style={{ padding: '0.4rem', display: 'inline-flex', alignItems: 'center', color: '#475569' }}
                                >
                                    <FaChevronDown size={11} style={{ transition: '0.25s', transform: deptDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                                </span>
                            </div>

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
                                        <FaThLarge size={12} />
                                        <span>{i18n.language === 'bn' ? 'সকল বিভাগ (All Departments)' : 'All Departments (সকল বিভাগ)'}</span>
                                    </Link>

                                    {/* নির্দিষ্ট ডিপার্টমেন্টে ক্লিক করলে শুধু ওই ডিপার্টমেন্টই ওপেন হবে */}
                                    {dynamicDepartments.map((dept) => {
                                        const isDeptActive = location.pathname.startsWith('/departments') && String(activeDeptId) === String(dept.id);
                                        return (
                                            <Link
                                                key={dept.id}
                                                to={`/departments?dept=${dept.id}`}
                                                className={`dropdown-item ${isDeptActive ? 'active-dept' : ''}`}
                                                onClick={() => {
                                                    setDeptDropdownOpen(false);
                                                    setIsMobileOpen(false);
                                                }}
                                            >
                                                <FaHospitalAlt size={12} style={{ color: dept.color || '#0046AD', flexShrink: 0 }} />
                                                <span>{getDeptName(dept)}</span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </li>

                        <li className={location.pathname === '/services' ? 'active' : ''} onClick={() => setIsMobileOpen(false)}>
                            <Link to="/services" className="nav-link-item">{t('services')}</Link>
                        </li>
                        <li className={location.pathname === '/doctors' ? 'active' : ''} onClick={() => setIsMobileOpen(false)}>
                            <Link to="/doctors" className="nav-link-item">{t('doctors')}</Link>
                        </li>
                        <li className={location.pathname === '/tests' ? 'active' : ''} onClick={() => setIsMobileOpen(false)}>
                            <Link to="/tests" className="nav-link-item">{t('tests')}</Link>
                        </li>
                    </div>

                    {/* Right Side Buttons: Appointment & Download Report */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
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