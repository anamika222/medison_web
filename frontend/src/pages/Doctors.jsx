import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FaSearch,
  FaCalendarAlt,
  FaClock,
  FaTimes,
  FaPaperPlane,
  FaCheckCircle,
  FaGraduationCap,
  FaHospital,
  FaSpinner,
  FaExclamationTriangle,
  FaHeartbeat,
  FaBrain,
  FaBaby,
  FaBone,
  FaUserMd,
  FaEye,
  FaTeeth,
  FaProcedures,
  FaStethoscope,
  FaAward,
  FaBuilding,
  FaGlobe,
  FaShieldAlt
} from 'react-icons/fa';

const API_BASE_URL = process.env.REACT_APP_API_URL || "/api";
const INITIAL_FORM_STATE = { name: '', phone: '', date: '', time: '' };

// ভাষা অনুযায়ী সঠিক ফিল্ড বেছে নেওয়ার হেল্পার ফাংশন (Fallback সহ)
const getLocalizedField = (obj, fieldBase, lang) => {
  if (!obj) return '';
  if (lang === 'bn') {
    return obj[`${fieldBase}_bn`] || obj[`${fieldBase}_en`] || obj[fieldBase] || '';
  }
  return obj[`${fieldBase}_en`] || obj[`${fieldBase}_bn`] || obj[fieldBase] || '';
};

// 3D Tilt Doctor Card Component + Premium Visual Design
const DoctorCard3D = ({ doc, index, setSelectedDoctor }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [8, -8]);
  const rotateY = useTransform(x, [-100, 100], [-8, 8]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;

    x.set(xPct * 200);
    y.set(yPct * 200);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // API-এর আসল ফিল্ডগুলোর সাথে ম্যাপিং
  const doctorName = getLocalizedField(doc, 'name', lang);
  const doctorDegrees = getLocalizedField(doc, 'degrees', lang);
  const doctorPosition = getLocalizedField(doc, 'position', lang);
  const doctorHospital = getLocalizedField(doc, 'hospital', lang);
  const chamberTime = getLocalizedField(doc, 'chamber_day_time', lang);

  const specialtyName = getLocalizedField(doc, 'specialty_name', lang) ||
    (typeof doc.specialty === 'object' ? getLocalizedField(doc.specialty, 'name', lang) : '');

  const departmentNames = Array.isArray(doc.departments_detail)
    ? doc.departments_detail.map(d => getLocalizedField(d, 'name', lang)).filter(Boolean)
    : (Array.isArray(doc.departments)
        ? doc.departments.map(d => typeof d === 'object' ? getLocalizedField(d, 'name', lang) : '').filter(Boolean)
        : []);

  const isEven = index % 2 === 0;
  const initialX = isEven ? -50 : 50;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: 25 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: (index % 2) * 0.12 }}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          background: 'linear-gradient(180deg, #ffffff 0%, #fcfdfe 100%)',
          borderRadius: '24px',
          padding: '1.75rem',
          border: '1px solid #e2e8f0',
          boxShadow: '0 20px 35px -12px rgba(15, 23, 42, 0.08), 0 4px 10px -2px rgba(13, 148, 136, 0.04)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          boxSizing: 'border-box',
          position: 'relative',
          overflow: 'hidden'
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        {/* Top Premium Gradient Accent Bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '5px',
            background: 'linear-gradient(90deg, #0d9488 0%, #0284c7 100%)'
          }}
        />

        <div>
          {/* Doctor Info Header */}
          <div style={{
            display: 'flex',
            gap: '1.15rem',
            alignItems: 'flex-start',
            marginBottom: '1.35rem',
            paddingBottom: '1.2rem',
            borderBottom: '1px dashed #e2e8f0',
            transform: 'translateZ(25px)',
            transformStyle: 'preserve-3d'
          }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{
                padding: '3px',
                borderRadius: '22px',
                background: 'linear-gradient(135deg, #0d9488, #38bdf8)',
                boxShadow: '0 10px 22px -5px rgba(13, 148, 136, 0.25)'
              }}>
                <img
                  src={doc.image || 'https://via.placeholder.com/130'}
                  alt={doctorName}
                  style={{
                    width: '96px',
                    height: '96px',
                    borderRadius: '19px',
                    objectFit: 'cover',
                    display: 'block',
                    backgroundColor: '#f8fafc'
                  }}
                />
              </div>

              {doc.is_confirmed && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    right: '-4px',
                    width: '24px',
                    height: '24px',
                    backgroundColor: '#10b981',
                    borderRadius: '50%',
                    border: '2.5px solid #ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontSize: '11px',
                    boxShadow: '0 4px 8px rgba(16, 185, 129, 0.35)'
                  }}
                  title={t('verified')}
                >
                  <FaShieldAlt />
                </span>
              )}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              {specialtyName && (
                <div style={{
                  fontSize: '0.74rem',
                  color: '#0f766e',
                  fontWeight: '700',
                  backgroundColor: '#f0fdfa',
                  border: '1px solid #ccfbf1',
                  padding: '0.28rem 0.65rem',
                  borderRadius: '20px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  marginBottom: '0.45rem',
                  lineHeight: '1.3'
                }}>
                  <FaAward style={{ color: '#0d9488', flexShrink: 0 }} />
                  <span>{specialtyName}</span>
                </div>
              )}

              <h3 style={{
                fontSize: '1.18rem',
                fontWeight: '800',
                color: '#0f172a',
                margin: '0 0 4px 0',
                lineHeight: '1.35',
                letterSpacing: '-0.2px'
              }}>
                {doctorName}
              </h3>

              {doctorPosition && (
                <div style={{
                  fontSize: '0.82rem',
                  color: '#0369a1',
                  fontWeight: '600',
                  lineHeight: '1.4'
                }}>
                  {doctorPosition}
                </div>
              )}
            </div>
          </div>

          {/* Credentials & Specific Departments */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            fontSize: '0.86rem',
            color: '#475569',
            marginBottom: '1.25rem',
            transform: 'translateZ(20px)'
          }}>
            {/* Degrees */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '9px',
                backgroundColor: '#f0fdfa',
                color: '#0d9488',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '1px'
              }}>
                <FaGraduationCap size={15} />
              </div>
              <div style={{ flex: 1, lineHeight: '1.5', fontWeight: '500', color: '#334155', whiteSpace: 'pre-line' }}>
                {doctorDegrees || t('qualificationsNA')}
              </div>
            </div>

            {/* Hospital / Institution */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '9px',
                backgroundColor: '#eff6ff',
                color: '#0284c7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '1px'
              }}>
                <FaHospital size={14} />
              </div>
              <div style={{ flex: 1, lineHeight: '1.5', fontWeight: '500', color: '#475569', paddingTop: '3px' }}>
                {doctorHospital || t('na')}
              </div>
            </div>

            {/* Departments Tags */}
            {departmentNames.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '1px'
                }}>
                  <FaBuilding size={13} />
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', flex: 1, paddingTop: '2px' }}>
                  {departmentNames.map((deptName, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: '#f1f5f9',
                        color: '#1e293b',
                        padding: '3px 10px',
                        borderRadius: '20px',
                        fontSize: '0.76rem',
                        fontWeight: '600',
                        border: '1px solid #e2e8f0'
                      }}
                    >
                      {deptName}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chamber Schedule Box */}
          <div style={{
            background: 'linear-gradient(135deg, #f8fafc 0%, #f0fdfa 100%)',
            padding: '0.9rem 1.05rem',
            borderRadius: '14px',
            fontSize: '0.83rem',
            marginBottom: '1.3rem',
            border: '1px solid #ccfbf1',
            transform: 'translateZ(15px)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              fontWeight: '700',
              color: '#0f766e',
              marginBottom: '4px',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.3px'
            }}>
              <FaClock color="#0d9488" /> {t('chamberSchedule')}
            </div>
            <div style={{ color: '#1e293b', fontWeight: '600', lineHeight: '1.5', whiteSpace: 'pre-line' }}>
              {chamberTime || t('everydaySchedule')}
            </div>
          </div>
        </div>

        {/* Card Footer Button */}
        <div style={{ transform: 'translateZ(25px)' }}>
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0 8px 20px rgba(13, 148, 136, 0.35)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedDoctor(doc)}
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
              color: '#ffffff',
              padding: '0.85rem 1.2rem',
              borderRadius: '14px',
              border: 'none',
              fontWeight: '700',
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '9px',
              boxShadow: '0 4px 14px rgba(13, 148, 136, 0.25)',
              transition: 'background 0.2s ease'
            }}
          >
            <FaCalendarAlt /> {t('bookAppointmentBtn') || (lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট নিন' : 'Book Appointment')}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Doctors = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const [doctorsData, setDoctorsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeDepartment, setActiveDepartment] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // ১৫টি ডিপার্টমেন্টের তালিকা ও ফিল্টারিং কিওয়ার্ড
  const DEPARTMENTS_LIST = useMemo(() => [
    { name: 'All', labelKey: 'dept_all', keywords: [], icon: <FaUserMd /> },
    { name: 'Pediatric Surgery', labelKey: 'dept_pediatric_surgery', keywords: ['pediatric', 'child', 'শিশু'], icon: <FaBaby /> },
    { name: 'General Surgery', labelKey: 'dept_general_surgery', keywords: ['general surgery', 'laparoscopic', 'colorectal', 'সার্জারি'], icon: <FaProcedures /> },
    { name: 'Gynecology', labelKey: 'dept_gynecology', keywords: ['gynecology', 'obstetrics', 'গাইনি'], icon: <FaUserMd /> },
    { name: 'Anesthesia', labelKey: 'dept_anesthesia', keywords: ['anesthesia', 'pain', 'অ্যানেস্থেশিয়া'], icon: <FaStethoscope /> },
    { name: 'Ultrasonography', labelKey: 'dept_ultrasonography', keywords: ['ultrasonography', 'sonology', 'আল্ট্রাসনোগ্রাফি'], icon: <FaStethoscope /> },
    { name: 'Ophthalmology', labelKey: 'dept_ophthalmology', keywords: ['ophthalmology', 'eye', 'চক্ষু'], icon: <FaEye /> },
    { name: 'Medicine', labelKey: 'dept_medicine', keywords: ['medicine', 'nephrology', 'diabetes', 'cardiology', 'respiratory', 'মেডিসিন'], icon: <FaHeartbeat /> },
    { name: 'Orthopedics', labelKey: 'dept_orthopedics', keywords: ['orthopedics', 'spine', 'rheumatology', 'অর্থোপেডিক'], icon: <FaBone /> },
    { name: 'Dental', labelKey: 'dept_dental', keywords: ['dental', 'দন্ত'], icon: <FaTeeth /> },
    { name: 'Neurosurgery', labelKey: 'dept_neurosurgery', keywords: ['neurosurgery', 'neuro', 'নিউরো'], icon: <FaBrain /> },
    { name: 'Oncology', labelKey: 'dept_oncology', keywords: ['oncology', 'cancer', 'ক্যান্সার'], icon: <FaUserMd /> },
    { name: 'Physical Medicine', labelKey: 'dept_physical_medicine', keywords: ['physical medicine', 'rehabilitation', 'ফিজিক্যাল'], icon: <FaProcedures /> },
    { name: 'ENT', labelKey: 'dept_ent', keywords: ['ent', 'ear', 'nose', 'throat', 'নাক'], icon: <FaUserMd /> },
    { name: 'Public Health', labelKey: 'dept_public_health', keywords: ['public health', 'পাবলিক হেলথ'], icon: <FaStethoscope /> },
    { name: 'Ultrasound Gynecology', labelKey: 'dept_ultrasound_gynecology', keywords: ['ultrasound & gynecology', 'ultrasound gynecology'], icon: <FaUserMd /> }
  ], []);

  // Language Switcher Function
  const toggleLanguage = () => {
    const nextLang = i18n.language === 'bn' ? 'en' : 'bn';
    i18n.changeLanguage(nextLang);
  };

  // Debounce Search
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(searchQuery), 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch All Doctors Data Once
  useEffect(() => {
    const controller = new AbortController();
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE_URL}/doctors/`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Failed to fetch data! Status: ${response.status}`);

        const data = await response.json();
        const doctorList = Array.isArray(data) ? data : (data.results || []);
        setDoctorsData(doctorList);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || "Failed to load doctors list.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
    return () => controller.abort();
  }, []);

  // Department-wise + Search Filtering
  const filteredDoctors = useMemo(() => {
    const query = debouncedQuery.toLowerCase().trim();
    const selectedDeptObj = DEPARTMENTS_LIST.find(d => d.name === activeDepartment);

    return doctorsData.filter(doc => {
      const deptDetailsText = Array.isArray(doc.departments_detail)
        ? doc.departments_detail.map(d => `${d.name_en || ''} ${d.name_bn || ''} ${d.category || ''}`).join(' ').toLowerCase()
        : '';
      const specialtyText = `${doc.specialty_name_en || ''} ${doc.specialty_name_bn || ''}`.toLowerCase();

      // ১. ডিপার্টমেন্ট ফিল্টার চেক
      if (activeDepartment !== 'All') {
        const keywords = selectedDeptObj?.keywords || [activeDepartment.toLowerCase()];
        const matchesDept = keywords.some(kw =>
          deptDetailsText.includes(kw.toLowerCase()) || specialtyText.includes(kw.toLowerCase())
        );
        if (!matchesDept) return false;
      }

      // ২. সার্চ বক্স ফিল্টার চেক
      if (!query) return true;
      return (
        doc.name_en?.toLowerCase().includes(query) ||
        doc.name_bn?.toLowerCase().includes(query) ||
        doc.position_en?.toLowerCase().includes(query) ||
        doc.position_bn?.toLowerCase().includes(query) ||
        doc.degrees_en?.toLowerCase().includes(query) ||
        doc.degrees_bn?.toLowerCase().includes(query) ||
        doc.hospital_en?.toLowerCase().includes(query) ||
        doc.hospital_bn?.toLowerCase().includes(query) ||
        specialtyText.includes(query) ||
        deptDetailsText.includes(query)
      );
    });
  }, [doctorsData, activeDepartment, debouncedQuery, DEPARTMENTS_LIST]);

  const handleCloseModal = () => {
    setSelectedDoctor(null);
    setIsSubmitted(false);
    setSubmitError(null);
    setFormData(INITIAL_FORM_STATE);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    let timer;
    if (isSubmitted) {
      timer = setTimeout(() => handleCloseModal(), 2200);
    }
    return () => clearTimeout(timer);
  }, [isSubmitted]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/appointments/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctor: selectedDoctor?.id,
          patient_name: formData.name,
          phone: formData.phone,
          date: formData.date,
          time_slot: formData.time
        })
      });
      if (!response.ok) throw new Error('Booking failed! Please try again.');
      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Network error! Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedDocName = getLocalizedField(selectedDoctor, 'name', lang);
  const selectedDocSubtitle = getLocalizedField(selectedDoctor, 'position', lang) || getLocalizedField(selectedDoctor, 'hospital', lang);

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', color: '#0f172a', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", overflowX: 'hidden' }}>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Hero Banner Section */}
      <section style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #111827 50%, #064e3b 100%)',
        color: '#ffffff',
        padding: '5rem 1.5rem 7rem 1.5rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-10%', right: '10%', width: '350px', height: '350px', background: 'rgba(13, 148, 136, 0.25)', filter: 'blur(120px)', borderRadius: '50%' }} />

        {/* Top Floating Language Switcher Button */}
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', zIndex: 20 }}>
          <button
            onClick={toggleLanguage}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '0.85rem',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.3s ease'
            }}
          >
            <FaGlobe />
            <span>{i18n.language === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '3rem', flexWrap: 'wrap-reverse', position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ flex: '1 1 500px' }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 255, 255, 0.08)',
              padding: '0.4rem 1rem',
              borderRadius: '30px',
              fontSize: '0.85rem',
              fontWeight: '600',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              marginBottom: '1.2rem',
              backdropFilter: 'blur(8px)'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              {t('heroBadge')}
            </div>

            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', fontWeight: '800', marginBottom: '1.2rem', lineHeight: '1.2', letterSpacing: '-0.5px' }}>
              {t('heroTitle1')} <br/>
              <span style={{ background: 'linear-gradient(90deg, #2dd4bf, #5eead4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {t('heroTitle2')}
              </span>
            </h1>

            <p style={{ fontSize: '1.05rem', color: '#94a3b8', lineHeight: '1.7', marginBottom: '2rem', maxWidth: '520px' }}>
              {t('heroSubtitle')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ flex: '1 1 380px', display: 'flex', justifyContent: 'center', position: 'relative' }}
          >
            <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
                alt="Medical Doctors"
                style={{
                  width: '100%',
                  height: '360px',
                  objectFit: 'cover',
                  borderRadius: '24px',
                  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
                  border: '1px solid rgba(255,255,255,0.15)'
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Department Filter Bar */}
      <section style={{ maxWidth: '1140px', margin: '-3rem auto 3.5rem auto', padding: '0 1.5rem', position: 'relative', zIndex: 10 }}>
        <div style={{
          backgroundColor: '#ffffff',
          padding: '1.25rem',
          borderRadius: '20px',
          boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.06)',
          border: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.9rem 1rem 0.9rem 3.2rem',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                fontSize: '0.95rem',
                outline: 'none',
                backgroundColor: '#f8fafc',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Department Chips */}
          <div className="hide-scrollbar" style={{ display: 'flex', gap: '0.6rem', overflowX: 'auto', paddingBottom: '4px' }}>
            {DEPARTMENTS_LIST.map((dept) => {
              const isActive = activeDepartment === dept.name;
              return (
                <button
                  key={dept.name}
                  onClick={() => setActiveDepartment(dept.name)}
                  title={t(dept.labelKey)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0.65rem 1.1rem',
                    borderRadius: '12px',
                    border: 'none',
                    backgroundColor: isActive ? '#0d9488' : '#f1f5f9',
                    color: isActive ? '#ffffff' : '#475569',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 4px 12px rgba(13, 148, 136, 0.25)' : 'none'
                  }}
                >
                  <span style={{ fontSize: '0.9rem' }}>{dept.icon}</span>
                  {t(dept.labelKey)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Doctor Cards Grid */}
      <section style={{ maxWidth: '1140px', margin: '0 auto 5rem auto', padding: '0 1.5rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: '#0d9488' }}>
            <FaSpinner style={{ fontSize: '2.5rem', animation: 'spin 1s linear infinite' }} />
            <p style={{ marginTop: '1rem', fontWeight: '600', color: '#64748b' }}>{t('loading')}</p>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '2.5rem', backgroundColor: '#fef2f2', borderRadius: '16px', color: '#991b1b', border: '1px solid #fecaca' }}>
            <FaExclamationTriangle size={32} style={{ marginBottom: '0.5rem' }} />
            <h3>{t('errorTitle')}</h3>
            <p>{error}</p>
          </div>
        ) : (
          <AnimatePresence>
            {filteredDoctors.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.8rem' }}>
                {filteredDoctors.map((doc, index) => (
                  <DoctorCard3D
                    key={doc.id || index}
                    doc={doc}
                    index={index}
                    setSelectedDoctor={setSelectedDoctor}
                  />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: '#ffffff', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                <p style={{ fontSize: '1.1rem', color: '#64748b', margin: 0 }}>{t('noDoctors')}</p>
              </div>
            )}
          </AnimatePresence>
        )}
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(8px)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '24px',
                padding: '2rem',
                maxWidth: '460px',
                width: '100%',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Modal Top Accent Bar */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '5px',
                  background: 'linear-gradient(90deg, #0d9488 0%, #0284c7 100%)'
                }}
              />

              <button
                onClick={handleCloseModal}
                style={{ position: 'absolute', right: '1.2rem', top: '1.2rem', border: 'none', backgroundColor: '#f1f5f9', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <FaTimes size={14} />
              </button>

              {isSubmitted ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                  <div style={{ width: '60px', height: '60px', backgroundColor: '#d1fae5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                    <FaCheckCircle size={32} color="#059669" />
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.4rem' }}>{t('bookingSuccessTitle')}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                    {t('bookingSuccessMsg', { name: selectedDocName })}
                  </p>
                </div>
              ) : (
                <>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.1rem',
                    marginBottom: '1.5rem',
                    padding: '0.9rem',
                    backgroundColor: '#f8fafc',
                    borderRadius: '18px',
                    border: '1px solid #e2e8f0'
                  }}>
                    <img
                      src={selectedDoctor.image || 'https://via.placeholder.com/90'}
                      alt=""
                      style={{
                        width: '74px',
                        height: '74px',
                        borderRadius: '16px',
                        objectFit: 'cover',
                        border: '2px solid #0d9488'
                      }}
                    />
                    <div>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        color: '#0f766e',
                        backgroundColor: '#ccfbf1',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        textTransform: 'uppercase',
                        display: 'inline-block',
                        marginBottom: '4px'
                      }}>
                        {t('bookSerial')}
                      </span>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', margin: 0 }}>{selectedDocName}</h3>
                      <p style={{ fontSize: '0.8rem', color: '#475569', fontWeight: '500', margin: '2px 0 0 0' }}>{selectedDocSubtitle}</p>
                    </div>
                  </div>

                  {submitError && (
                    <div style={{ backgroundColor: '#fef2f2', color: '#991b1b', padding: '0.6rem 0.8rem', borderRadius: '8px', fontSize: '0.82rem', marginBottom: '1rem' }}>
                      {submitError}
                    </div>
                  )}

                  <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#334155', display: 'block', marginBottom: '0.3rem' }}>{t('patientName')}</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder={t('patientNamePlaceholder')}
                        value={formData.name}
                        onChange={handleInputChange}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem', boxSizing: 'border-box' }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#334155', display: 'block', marginBottom: '0.3rem' }}>{t('phone')}</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder={t('phonePlaceholder')}
                        value={formData.phone}
                        onChange={handleInputChange}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem', boxSizing: 'border-box' }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#334155', display: 'block', marginBottom: '0.3rem' }}>{t('date')}</label>
                        <input
                          type="date"
                          name="date"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          value={formData.date}
                          onChange={handleInputChange}
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem', boxSizing: 'border-box' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#334155', display: 'block', marginBottom: '0.3rem' }}>{t('time')}</label>
                        <select
                          name="time"
                          required
                          value={formData.time}
                          onChange={handleInputChange}
                          style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.85rem', backgroundColor: '#fff', boxSizing: 'border-box' }}
                        >
                          <option value="">{t('selectShift')}</option>
                          <option value="Morning">{t('morning')}</option>
                          <option value="Evening">{t('evening')}</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
                        color: '#ffffff',
                        padding: '0.85rem',
                        borderRadius: '12px',
                        border: 'none',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        marginTop: '0.5rem',
                        boxShadow: '0 4px 12px rgba(13, 148, 136, 0.25)'
                      }}
                    >
                      {isSubmitting ? <FaSpinner style={{ animation: 'spin 1s linear infinite' }} /> : <FaPaperPlane />}
                      {isSubmitting ? t('processing') : t('confirmAppointment')}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Doctors;
