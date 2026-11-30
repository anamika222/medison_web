import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import * as FaIcons from 'react-icons/fa';
import { 
  FaSearch, 
  FaTimes, 
  FaSpinner, 
  FaExclamationTriangle, 
  FaUserMd, 
  FaClock, 
  FaArrowRight,
  FaStethoscope,
  FaGraduationCap,
  FaHospital,
  FaAward,
  FaCalendarAlt,
  FaShieldAlt
} from 'react-icons/fa';

const API_BASE_URL = process.env.REACT_APP_API_URL || "/api";

// ভাষা অনুযায়ী সঠিক ফিল্ড বেছে নেওয়ার হেল্পার ফাংশন (Fallback সহ)
const getLocalizedField = (obj, fieldBase, lang) => {
  if (!obj) return '';
  if (lang === 'bn') {
    return obj[`${fieldBase}_bn`] || obj[`${fieldBase}_en`] || obj[fieldBase] || '';
  }
  return obj[`${fieldBase}_en`] || obj[`${fieldBase}_bn`] || obj[fieldBase] || '';
};

// Dynamic Icon Component
const DynamicIcon = ({ name, color, size = 28 }) => {
  const IconComponent = FaIcons[name] || FaStethoscope;
  return <IconComponent style={{ color: color || '#0046AD', fontSize: `${size}px` }} />;
};

// Premium Department Card Component
const DepartmentCard = ({ dept, index, matchingDoctorsCount, onSelect }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const isEven = index % 2 === 0;
  const initialX = isEven ? -50 : 50;
  const accentColor = dept.color || '#0046AD';

  const name = getLocalizedField(dept, 'name', currentLang);
  const tagline = getLocalizedField(dept, 'tagline', currentLang);
  const description = getLocalizedField(dept, 'description', currentLang);
  const availability = getLocalizedField(dept, 'availability', currentLang) || t('24_7_service');

  const count = matchingDoctorsCount > 0 ? matchingDoctorsCount : dept.get_doctors_count;
  const doctorsBadgeText = getLocalizedField(dept, 'doctors_count', currentLang) || 
    (count !== undefined ? `${count} ${t('specialist_doctors')}` : t('specialist_doctors'));

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: 25 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: (index % 2) * 0.1 }}
      whileHover={{ y: -8, boxShadow: `0 25px 40px -15px ${accentColor}25` }}
      style={{
        background: 'linear-gradient(180deg, #ffffff 0%, #fcfdfe 100%)',
        borderRadius: '24px',
        padding: '1.85rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 15px 30px -10px rgba(15, 23, 42, 0.06)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        transition: 'box-shadow 0.3s ease'
      }}
    >
      {/* Top Premium Accent Bar */}
      <div 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          height: '6px', 
          background: `linear-gradient(90deg, ${accentColor} 0%, ${accentColor}99 100%)`
        }} 
      />

      {/* Subtle Decorative Corner Glow */}
      <div 
        style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '110px',
          height: '110px',
          borderRadius: '50%',
          backgroundColor: `${accentColor}08`,
          pointerEvents: 'none'
        }}
      />

      <div>
        {/* Icon & Doctors Badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.3rem' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '18px',
            background: `linear-gradient(135deg, ${accentColor}18 0%, ${accentColor}08 100%)`,
            border: `1px solid ${accentColor}25`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 8px 16px -4px ${accentColor}20`
          }}>
            <DynamicIcon name={dept.icon_name} color={accentColor} size={30} />
          </div>

          <div style={{
            fontSize: '0.78rem',
            fontWeight: '700',
            color: accentColor,
            backgroundColor: `${accentColor}10`,
            border: `1px solid ${accentColor}25`,
            padding: '0.4rem 0.85rem',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <FaUserMd color={accentColor} />
            <span>{doctorsBadgeText}</span>
          </div>
        </div>

        {/* Title & Tagline */}
        <h3 style={{ fontSize: '1.28rem', fontWeight: '800', color: '#0f172a', margin: '0 0 6px 0', lineHeight: '1.35', letterSpacing: '-0.2px' }}>
          {name}
        </h3>

        {tagline && (
          <p style={{ fontSize: '0.84rem', fontWeight: '700', color: accentColor, margin: '0 0 1rem 0' }}>
            {tagline}
          </p>
        )}

        {/* Description Snippet */}
        <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: '1.65', margin: '0 0 1.3rem 0' }}>
          {description?.length > 115 
            ? `${description.substring(0, 115)}...` 
            : description}
        </p>
      </div>

      <div>
        {/* Availability info */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          fontSize: '0.82rem', 
          color: '#334155', 
          fontWeight: '600',
          marginBottom: '1.25rem',
          padding: '0.65rem 0.9rem',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #f1f5f9'
        }}>
          <FaClock color="#10b981" size={14} />
          <span>{availability}</span>
        </div>

        {/* Details Button */}
        <button
          onClick={() => onSelect(dept)}
          style={{
            width: '100%',
            backgroundColor: '#f8fafc',
            color: '#0f172a',
            border: '1px solid #cbd5e1',
            padding: '0.82rem 1.1rem',
            borderRadius: '14px',
            fontWeight: '700',
            fontSize: '0.9rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.25s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = accentColor;
            e.currentTarget.style.color = '#ffffff';
            e.currentTarget.style.borderColor = accentColor;
            e.currentTarget.style.boxShadow = `0 8px 20px -5px ${accentColor}60`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#f8fafc';
            e.currentTarget.style.color = '#0f172a';
            e.currentTarget.style.borderColor = '#cbd5e1';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <span>{t('view_department_details')}</span>
          <FaArrowRight size={12} />
        </button>
      </div>
    </motion.div>
  );
};

// Department Modal Doctor Mini-Card (Doctors.jsx থেকে আসা সব তথ্যের প্রিমিয়াম প্রদর্শন)
const DeptDoctorItem = ({ doc, accentColor }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const doctorName = getLocalizedField(doc, 'name', lang);
  const doctorDegrees = getLocalizedField(doc, 'degrees', lang);
  const doctorPosition = getLocalizedField(doc, 'position', lang);
  const doctorHospital = getLocalizedField(doc, 'hospital', lang);
  const chamberTime = getLocalizedField(doc, 'chamber_day_time', lang);
  const specialtyName = getLocalizedField(doc, 'specialty_name', lang) ||
    (typeof doc.specialty === 'object' ? getLocalizedField(doc.specialty, 'name', lang) : '');

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '18px',
        padding: '1.25rem',
        border: '1px solid #e2e8f0',
        boxShadow: '0 8px 20px -6px rgba(15, 23, 42, 0.06)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0.9rem'
      }}
    >
      <div>
        {/* Doctor Header */}
        <div style={{ display: 'flex', gap: '0.95rem', alignItems: 'center', marginBottom: '0.9rem' }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <img
              src={doc.image || 'https://via.placeholder.com/100'}
              alt={doctorName}
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '16px',
                objectFit: 'cover',
                border: `2px solid ${accentColor || '#0d9488'}`
              }}
            />
            {doc.is_confirmed && (
              <span
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  right: '-4px',
                  width: '20px',
                  height: '20px',
                  backgroundColor: '#10b981',
                  borderRadius: '50%',
                  border: '2px solid #ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontSize: '9px'
                }}
                title={t('verified')}
              >
                <FaShieldAlt />
              </span>
            )}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            {specialtyName && (
              <span style={{
                fontSize: '0.7rem',
                fontWeight: '700',
                color: '#0f766e',
                backgroundColor: '#f0fdfa',
                border: '1px solid #ccfbf1',
                padding: '2px 8px',
                borderRadius: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                marginBottom: '4px'
              }}>
                <FaAward size={10} /> {specialtyName}
              </span>
            )}
            <h4 style={{ fontSize: '1.02rem', fontWeight: '800', color: '#0f172a', margin: '0 0 2px 0', lineHeight: '1.3' }}>
              {doctorName}
            </h4>
            {doctorPosition && (
              <p style={{ fontSize: '0.78rem', fontWeight: '600', color: '#0369a1', margin: 0 }}>
                {doctorPosition}
              </p>
            )}
          </div>
        </div>

        {/* Degrees & Hospital */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.8rem', color: '#475569' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '7px' }}>
            <FaGraduationCap color="#0d9488" size={14} style={{ marginTop: '2px', flexShrink: 0 }} />
            <span style={{ lineHeight: '1.4', whiteSpace: 'pre-line' }}>{doctorDegrees || t('qualificationsNA')}</span>
          </div>

          {doctorHospital && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '7px' }}>
              <FaHospital color="#0284c7" size={13} style={{ marginTop: '2px', flexShrink: 0 }} />
              <span style={{ lineHeight: '1.4' }}>{doctorHospital}</span>
            </div>
          )}

          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '7px',
            backgroundColor: '#f8fafc',
            padding: '0.55rem 0.75rem',
            borderRadius: '10px',
            border: '1px solid #f1f5f9',
            marginTop: '4px'
          }}>
            <FaClock color="#0d9488" size={13} style={{ marginTop: '2px', flexShrink: 0 }} />
            <div style={{ fontSize: '0.78rem', color: '#1e293b', fontWeight: '600', whiteSpace: 'pre-line' }}>
              {chamberTime || t('everydaySchedule')}
            </div>
          </div>
        </div>
      </div>

      {/* Book Appointment Link */}
      <Link
        to="/take-appointment"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '7px',
          background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
          color: '#ffffff',
          textDecoration: 'none',
          padding: '0.65rem 1rem',
          borderRadius: '10px',
          fontSize: '0.82rem',
          fontWeight: '700',
          boxShadow: '0 4px 10px rgba(13, 148, 136, 0.2)'
        }}
      >
        <FaCalendarAlt size={12} />
        {t('bookAppointmentBtn') || (lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট নিন' : 'Book Appointment')}
      </Link>
    </div>
  );
};

const Departments = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const [searchParams, setSearchParams] = useSearchParams();

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const deptParam = searchParams.get('dept');
  const [selectedCategory, setSelectedCategory] = useState(deptParam || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState(null);

  // Sync selectedCategory when URL query param changes (e.g., from Header dropdown)
  useEffect(() => {
    setSelectedCategory(deptParam || 'all');
    setSearchQuery('');
  }, [deptParam]);

  const handleCategoryChange = (catKey) => {
    setSelectedCategory(catKey);
    if (catKey === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ dept: catKey });
    }
  };

  // Category choices with matching keywords for accurate filtering
  const categoryChoices = useMemo(() => [
    { key: 'all', label: t('cat_all'), keywords: [] },
    { key: 'pediatric_surgery', label: t('cat_pediatric_surgery'), keywords: ['pediatric', 'child', 'শিশু'] },
    { key: 'general_laparoscopic', label: t('cat_general_laparoscopic'), keywords: ['general', 'laparoscopic', 'colorectal', 'surgery', 'সার্জারি'] },
    { key: 'gynecology_obs', label: t('cat_gynecology_obs'), keywords: ['gynecology', 'obstetrics', 'gynae', 'গাইনি'] },
    { key: 'anesthesia_pain', label: t('cat_anesthesia_pain'), keywords: ['anesthesia', 'pain', 'অ্যানেস্থেশিয়া'] },
    { key: 'ultrasonography', label: t('cat_ultrasonography'), keywords: ['ultrasonography', 'sonology', 'আল্ট্রাসনোগ্রাফি'] },
    { key: 'ophthalmology', label: t('cat_ophthalmology'), keywords: ['ophthalmology', 'eye', 'চক্ষু'] },
    { key: 'general_medicine', label: t('cat_general_medicine'), keywords: ['medicine', 'nephrology', 'diabetes', 'cardiology', 'respiratory', 'মেডিসিন'] },
    { key: 'orthopedics', label: t('cat_orthopedics'), keywords: ['orthopedics', 'spine', 'rheumatology', 'অর্থোপেডিক'] },
    { key: 'dental', label: t('cat_dental'), keywords: ['dental', 'দন্ত'] },
    { key: 'neurosurgery', label: t('cat_neurosurgery'), keywords: ['neurosurgery', 'neuro', 'নিউরো'] },
    { key: 'oncology', label: t('cat_oncology'), keywords: ['oncology', 'cancer', 'ক্যান্সার'] },
    { key: 'physical_medicine', label: t('cat_physical_medicine'), keywords: ['physical', 'rehabilitation', 'ফিজিক্যাল'] },
    { key: 'ent', label: t('cat_ent'), keywords: ['ent', 'ear', 'nose', 'throat', 'নাক'] },
    { key: 'public_health', label: t('cat_public_health'), keywords: ['public_health', 'public health', 'পাবলিক হেলথ'] },
    { key: 'ultrasound_gynae', label: t('cat_ultrasound_gynae'), keywords: ['ultrasound_gynae', 'ultrasound & gynecology', 'ultrasound gynecology'] }
  ], [t]);

  // Fetch All Departments and All Doctors Once
  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [deptRes, docRes] = await Promise.all([
          fetch(`${API_BASE_URL}/departments/`, { signal: controller.signal }),
          fetch(`${API_BASE_URL}/doctors/`, { signal: controller.signal })
        ]);

        if (!deptRes.ok) throw new Error(`${t('error_loading')} Status: ${deptRes.status}`);

        const deptData = await deptRes.json();
        const deptList = Array.isArray(deptData) ? deptData : (deptData.results || []);
        setDepartments(deptList);

        if (docRes.ok) {
          const docData = await docRes.json();
          const docList = Array.isArray(docData) ? docData : (docData.results || []);
          setDoctors(docList);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || t('something_went_wrong'));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => controller.abort();
  }, [t]);

  // Helper to get doctors belonging to a specific department
  const getDoctorsForDepartment = (dept) => {
    if (!dept || !Array.isArray(doctors)) return [];

    const deptId = dept.id;
    const deptNameEn = (dept.name_en || dept.name || '').toLowerCase().trim();
    const deptNameBn = (dept.name_bn || '').toLowerCase().trim();
    const deptCat = (dept.category || '').toLowerCase().trim();

    const matchedCatObj = categoryChoices.find(c => c.key === deptCat);
    const keywords = matchedCatObj?.keywords || [];

    return doctors.filter(doc => {
      // ১. সরাসরি ID ম্যাচিং (departments_detail বা departments অ্যারে থেকে)
      if (Array.isArray(doc.departments_detail) && doc.departments_detail.some(d => d.id === deptId)) {
        return true;
      }
      if (Array.isArray(doc.departments) && doc.departments.some(d => (typeof d === 'object' ? d.id === deptId : d === deptId))) {
        return true;
      }

      // ২. নাম বা ক্যাটাগরি ম্যাচিং (Fallback)
      const docDeptText = Array.isArray(doc.departments_detail)
        ? doc.departments_detail.map(d => `${d.name_en || ''} ${d.name_bn || ''} ${d.category || ''}`).join(' ').toLowerCase()
        : '';
      const docSpecialtyText = `${doc.specialty_name_en || ''} ${doc.specialty_name_bn || ''}`.toLowerCase();
      const combinedDocText = `${docDeptText} ${docSpecialtyText}`;

      if (deptNameEn && combinedDocText.includes(deptNameEn)) return true;
      if (deptNameBn && combinedDocText.includes(deptNameBn)) return true;
      if (keywords.length > 0 && keywords.some(kw => combinedDocText.includes(kw.toLowerCase()))) return true;

      return false;
    });
  };

  // Selected Department's Doctors List for Modal
  const selectedDeptDoctors = useMemo(() => {
    return getDoctorsForDepartment(selectedDept);
  }, [selectedDept, doctors, categoryChoices]);

  // Category + Search Filter (Instant & Exact)
  const filteredDepartments = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const selectedCatObj = categoryChoices.find(c => c.key === selectedCategory);

    return departments.filter(d => {
      const catField = (d.category || '').toLowerCase();
      const nameEn = (d.name_en || d.name || '').toLowerCase();
      const nameBn = (d.name_bn || '').toLowerCase();

      // ১. ক্যাটাগরি ফিল্টার চেক
      if (selectedCategory !== 'all') {
        const keywords = selectedCatObj?.keywords || [selectedCategory.toLowerCase()];
        const matchesCat = 
          catField === selectedCategory.toLowerCase() ||
          keywords.some(kw => 
            catField.includes(kw.toLowerCase()) || 
            nameEn.includes(kw.toLowerCase()) || 
            nameBn.includes(kw.toLowerCase())
          );

        if (!matchesCat) return false;
      }

      // ২. সার্চ বক্স ফিল্টার চেক
      if (!query) return true;

      const tagline = getLocalizedField(d, 'tagline', currentLang).toLowerCase();
      const description = getLocalizedField(d, 'description', currentLang).toLowerCase();
      const deptId = (d.dept_id || '').toLowerCase();

      return (
        nameEn.includes(query) || 
        nameBn.includes(query) || 
        tagline.includes(query) || 
        description.includes(query) || 
        deptId.includes(query)
      );
    });
  }, [departments, selectedCategory, searchQuery, currentLang, categoryChoices]);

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

      {/* Hero Header */}
      <section style={{ 
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0046AD 100%)', 
        color: '#ffffff', 
        padding: '5rem 1.5rem 6rem 1.5rem', 
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-20%', right: '10%', width: '320px', height: '320px', background: 'rgba(56, 189, 248, 0.18)', filter: 'blur(110px)', borderRadius: '50%' }} />
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ 
              backgroundColor: 'rgba(255,255,255,0.12)', 
              padding: '0.45rem 1.25rem', 
              borderRadius: '30px', 
              fontSize: '0.85rem', 
              fontWeight: '600',
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'inline-block',
              marginBottom: '1rem',
              backdropFilter: 'blur(6px)'
            }}
          >
            {t('specialized_medical_care')}
          </motion.span>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', fontWeight: '800', margin: '0 0 1rem 0', letterSpacing: '-0.5px' }}
          >
            {t('our_clinical_departments')}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: '1.65', margin: 0 }}
          >
            {t('dept_hero_subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Search & Category Filter Section */}
      <section style={{ maxWidth: '1140px', margin: '-2.5rem auto 3rem auto', padding: '0 1.5rem', position: 'relative', zIndex: 10 }}>
        <div style={{ 
          backgroundColor: '#ffffff', 
          padding: '1.35rem', 
          borderRadius: '22px', 
          boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.08)', 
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
              placeholder={t('search_dept_placeholder')} 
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

          {/* Category Chips */}
          <div className="hide-scrollbar" style={{ display: 'flex', gap: '0.6rem', overflowX: 'auto', paddingBottom: '4px' }}>
            {categoryChoices.map((cat) => {
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => handleCategoryChange(cat.key)}
                  style={{
                    padding: '0.65rem 1.15rem',
                    borderRadius: '12px',
                    border: 'none',
                    backgroundColor: isActive ? '#0046AD' : '#f1f5f9',
                    color: isActive ? '#ffffff' : '#475569',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 4px 12px rgba(0, 70, 173, 0.25)' : 'none'
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid Display Section */}
      <section style={{ maxWidth: '1140px', margin: '0 auto 5rem auto', padding: '0 1.5rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: '#0046AD' }}>
            <FaSpinner style={{ fontSize: '2.5rem', animation: 'spin 1s linear infinite' }} />
            <p style={{ marginTop: '1rem', fontWeight: '600', color: '#64748b' }}>{t('loading_departments')}</p>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '2.5rem', backgroundColor: '#fef2f2', borderRadius: '16px', color: '#991b1b', border: '1px solid #fecaca' }}>
            <FaExclamationTriangle size={32} style={{ marginBottom: '0.5rem' }} />
            <h3>{t('error_loading')}</h3>
            <p>{error}</p>
          </div>
        ) : (
          <AnimatePresence>
            {filteredDepartments.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.8rem' }}>
                {filteredDepartments.map((dept, index) => (
                  <DepartmentCard 
                    key={dept.id || dept.dept_id || index} 
                    dept={dept} 
                    index={index}
                    matchingDoctorsCount={getDoctorsForDepartment(dept).length}
                    onSelect={setSelectedDept} 
                  />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: '#ffffff', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                <p style={{ fontSize: '1.1rem', color: '#64748b', margin: 0 }}>{t('no_departments_found')}</p>
              </div>
            )}
          </AnimatePresence>
        )}
      </section>

      {/* Detailed Department + Specific Doctors Modal */}
      <AnimatePresence>
        {selectedDept && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.72)',
              backdropFilter: 'blur(8px)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.2rem'
            }}
            onClick={() => setSelectedDept(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '26px',
                padding: '2rem',
                maxWidth: '880px',
                width: '100%',
                maxHeight: '88vh',
                overflowY: 'auto',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
                position: 'relative'
              }}
            >
              {/* Modal Top Accent Bar */}
              <div 
                style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  right: 0, 
                  height: '6px', 
                  backgroundColor: selectedDept.color || '#0046AD' 
                }} 
              />

              {/* Close Button */}
              <button 
                onClick={() => setSelectedDept(null)}
                style={{ 
                  position: 'absolute', 
                  right: '1.3rem', 
                  top: '1.3rem', 
                  border: 'none', 
                  backgroundColor: '#f1f5f9', 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: '50%', 
                  cursor: 'pointer', 
                  color: '#475569', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  transition: 'background 0.2s'
                }}
              >
                <FaTimes size={15} />
              </button>

              {/* Department Header Info */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', marginBottom: '1.3rem', paddingRight: '2.5rem' }}>
                <div style={{
                  width: '66px',
                  height: '66px',
                  borderRadius: '18px',
                  backgroundColor: `${selectedDept.color || '#0046AD'}15`,
                  border: `1px solid ${selectedDept.color || '#0046AD'}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <DynamicIcon name={selectedDept.icon_name} color={selectedDept.color} size={32} />
                </div>

                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '800', margin: 0, color: '#0f172a', lineHeight: '1.3' }}>
                    {getLocalizedField(selectedDept, 'name', currentLang)}
                  </h2>
                  {getLocalizedField(selectedDept, 'tagline', currentLang) && (
                    <p style={{ fontSize: '0.88rem', fontWeight: '700', color: selectedDept.color || '#0046AD', margin: '3px 0 0 0' }}>
                      {getLocalizedField(selectedDept, 'tagline', currentLang)}
                    </p>
                  )}
                </div>
              </div>

              {/* Meta Badges */}
              <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1.4rem', flexWrap: 'wrap' }}>
                <span style={{ backgroundColor: '#f1f5f9', color: '#1e293b', padding: '0.45rem 0.9rem', borderRadius: '10px', fontSize: '0.82rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FaUserMd color={selectedDept.color || '#0046AD'} /> 
                  {selectedDeptDoctors.length > 0 
                    ? `${selectedDeptDoctors.length} ${t('specialist_doctors')}` 
                    : (getLocalizedField(selectedDept, 'doctors_count', currentLang) || t('specialist_doctors'))}
                </span>
                <span style={{ backgroundColor: '#f0fdf4', color: '#166534', padding: '0.45rem 0.9rem', borderRadius: '10px', fontSize: '0.82rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FaClock color="#10b981" /> {getLocalizedField(selectedDept, 'availability', currentLang) || t('24_7_service')}
                </span>
              </div>

              {/* Department Overview Description */}
              <div style={{
                backgroundColor: '#f8fafc',
                padding: '1.15rem 1.25rem',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                marginBottom: '1.8rem'
              }}>
                <h4 style={{ fontSize: '0.92rem', fontWeight: '800', color: '#0f172a', margin: '0 0 0.45rem 0' }}>
                  {t('overview_services')}:
                </h4>
                <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: '1.65', margin: 0, whiteSpace: 'pre-line' }}>
                  {getLocalizedField(selectedDept, 'description', currentLang)}
                </p>
              </div>

              {/* Specific Department Doctors Section */}
              <div style={{ marginBottom: '1.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaUserMd color={selectedDept.color || '#0046AD'} />
                    <span>
                      {currentLang === 'bn' ? 'এই বিভাগের বিশেষজ্ঞ চিকিৎসকবৃন্দ' : 'Specialist Doctors in This Department'}
                    </span>
                  </h3>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    backgroundColor: '#eff6ff',
                    color: '#0046AD',
                    padding: '3px 10px',
                    borderRadius: '20px'
                  }}>
                    {selectedDeptDoctors.length} {currentLang === 'bn' ? 'জন' : 'Doctors'}
                  </span>
                </div>

                {selectedDeptDoctors.length > 0 ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
                    {selectedDeptDoctors.map((doc, idx) => (
                      <DeptDoctorItem 
                        key={doc.id || idx} 
                        doc={doc} 
                        accentColor={selectedDept.color || '#0046AD'} 
                      />
                    ))}
                  </div>
                ) : (
                  <div style={{
                    textAlign: 'center',
                    padding: '1.8rem',
                    backgroundColor: '#f8fafc',
                    borderRadius: '14px',
                    border: '1px dashed #cbd5e1',
                    color: '#64748b',
                    fontSize: '0.9rem'
                  }}>
                    {t('noDoctors') || (currentLang === 'bn' ? 'এই বিভাগে বর্তমানে কোনো ডাক্তারের তথ্য পাওয়া যায়নি।' : 'No specialist doctors listed under this department yet.')}
                  </div>
                )}
              </div>

              {/* Footer Close Button */}
              <button
                onClick={() => setSelectedDept(null)}
                style={{
                  width: '100%',
                  backgroundColor: selectedDept.color || '#0046AD',
                  color: '#ffffff',
                  padding: '0.88rem',
                  borderRadius: '14px',
                  border: 'none',
                  fontWeight: '700',
                  fontSize: '0.92rem',
                  cursor: 'pointer'
                }}
              >
                {t('close')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Departments;