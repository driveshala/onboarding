import { useState, useRef, useEffect, useCallback } from 'react';
import StepIndicator from './StepIndicator';
import FileUpload from './FileUpload';
import { supabase } from '../../lib/supabase';
import { Plus, Trash2, CheckCircle, ArrowRight, ArrowLeft, Phone, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli', 'Daman and Diu', 'Lakshadweep', 'Puducherry'
];

// ── OTP Config ──
const ADMIN_API_BASE = import.meta.env.VITE_ADMIN_API_URL || '';

// ── Field wrapper with error ──
function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
        {label} {required && <span className="text-[#0A0A0A]">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-[#0A0A0A] font-medium flex items-center gap-1">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  );
}

const inputClass = "w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#0A0A0A]/20 outline-none transition text-[15px]";
const inputErrorClass = "w-full px-4 py-3 rounded-xl bg-[#0A0A0A]/[0.05] border border-[#0A0A0A] focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#0A0A0A]/20 outline-none transition text-[15px]";

export default function SchoolRegistrationForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // OTP State
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpCode, setOtpCode] = useState(['', '', '', '', '', '']);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [otpError, setOtpError] = useState('');
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // OTP countdown timer
  useEffect(() => {
    if (otpCountdown <= 0) return;
    const t = setTimeout(() => setOtpCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [otpCountdown]);

  // Form State
  const [formData, setFormData] = useState({
    schoolName: '', schoolType: 'motor_training_school', rtoLicenseNumber: '', gstNumber: '', yearEstablished: '', description: '',
    ownerName: '', ownerPhone: '', ownerEmail: '', ownerDob: '', ownerGender: 'male', ownerAadhaar: '', ownerPan: '',
    address: '', city: '', state: '', pinCode: '', schoolPhone: '', schoolEmail: '', website: '',
    confirmAccurate: false, agreeTerms: false
  });

  const [docs, setDocs] = useState<{
    docRtoLicense: File | null;
    docPanCard: File | null;
    docAadhaarCard: File | null;
    docGstCert: File | null;
    docBusinessReg: File | null;
    docOwnerPhoto: File | null;
  }>({
    docRtoLicense: null, docPanCard: null, docAadhaarCard: null, docGstCert: null, docBusinessReg: null, docOwnerPhoto: null
  });

  const [vehicles, setVehicles] = useState([
    { type: 'car', transmission: 'manual', make: '', model: '', year: '', registrationNumber: '', color: '' }
  ]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    // Clear field error when user types
    if (fieldErrors[name]) {
      setFieldErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
    }
  };

  // ── Step Validation ──
  const validateStep = useCallback((step: number): Record<string, string> => {
    const errors: Record<string, string> = {};
    switch (step) {
      case 1:
        if (!formData.schoolName.trim()) errors.schoolName = 'School name is required';
        if (!formData.rtoLicenseNumber.trim()) errors.rtoLicenseNumber = 'RTO License number is required';
        if (!formData.yearEstablished) errors.yearEstablished = 'Year established is required';
        else {
          const yr = parseInt(formData.yearEstablished);
          if (yr < 1950 || yr > new Date().getFullYear()) errors.yearEstablished = 'Enter a valid year (1950 - present)';
        }
        break;
      case 2:
        if (!formData.ownerName.trim()) errors.ownerName = 'Owner name is required';
        if (!formData.ownerPhone || formData.ownerPhone.replace(/\D/g, '').length !== 10) errors.ownerPhone = 'Valid 10-digit phone number is required';
        if (!formData.ownerEmail.trim()) errors.ownerEmail = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.ownerEmail)) errors.ownerEmail = 'Enter a valid email address';
        if (!formData.ownerDob) errors.ownerDob = 'Date of birth is required';
        if (!formData.ownerAadhaar || formData.ownerAadhaar.replace(/\D/g, '').length !== 12) errors.ownerAadhaar = 'Valid 12-digit Aadhaar number is required';
        if (!formData.ownerPan || formData.ownerPan.length !== 10) errors.ownerPan = 'Valid 10-character PAN number is required';
        else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(formData.ownerPan.toUpperCase())) errors.ownerPan = 'PAN format: ABCDE1234F';
        // OTP verification check — always required
        if (!otpVerified) errors.ownerPhone = 'Phone number must be verified via OTP';
        break;
      case 3:
        if (!formData.address.trim()) errors.address = 'Address is required';
        if (!formData.city.trim()) errors.city = 'City is required';
        if (!formData.state) errors.state = 'State is required';
        if (!formData.pinCode || formData.pinCode.replace(/\D/g, '').length !== 6) errors.pinCode = 'Valid 6-digit PIN code is required';
        if (!formData.schoolPhone.trim()) errors.schoolPhone = 'School phone number is required';
        if (!formData.schoolEmail.trim()) errors.schoolEmail = 'School email is required';
        break;
      case 4:
        if (!docs.docRtoLicense) errors.docRtoLicense = 'RTO License document is required';
        if (!docs.docPanCard) errors.docPanCard = 'PAN Card document is required';
        if (!docs.docAadhaarCard) errors.docAadhaarCard = 'Aadhaar Card document is required';
        if (!docs.docOwnerPhoto) errors.docOwnerPhoto = 'Owner photo is required';
        break;
      case 5:
        if (!vehicles[0]?.make.trim()) errors['vehicle_make_0'] = 'Vehicle make/brand is required';
        if (!vehicles[0]?.model.trim()) errors['vehicle_model_0'] = 'Vehicle model is required';
        break;
    }
    return errors;
  }, [formData, docs, vehicles, otpVerified]);

  const handleNext = () => {
    const errors = validateStep(currentStep);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMsg('Please fill in all required fields before proceeding.');
      window.scrollTo({ top: 200, behavior: 'smooth' });
      return;
    }
    setFieldErrors({});
    setErrorMsg('');
    setCurrentStep(prev => Math.min(prev + 1, 6));
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setErrorMsg('');
    setFieldErrors({});
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  // ── OTP Functions ──
  const sendOTP = async () => {
    const phone = formData.ownerPhone.replace(/\D/g, '');
    if (phone.length !== 10) {
      setOtpError('Enter a valid 10-digit phone number first');
      return;
    }
    setOtpLoading(true);
    setOtpError('');

    try {
      // Try admin panel WhatsApp OTP
      if (ADMIN_API_BASE) {
        const res = await fetch(`${ADMIN_API_BASE}/api/otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'send', phone: `+91${phone}` }),
        });
        const data = await res.json();
        if (data.success) {
          setOtpSent(true);
          setOtpCountdown(30);
          setTimeout(() => otpRefs.current[0]?.focus(), 100);
        } else {
          setOtpError(data.error || 'Failed to send OTP. Ensure WhatsApp is connected in Admin Panel.');
        }
      } else {
        // Fallback: Use Supabase Edge Function
        const { data, error } = await supabase.functions.invoke('send-otp', {
          body: { phone: `+91${phone}`, action: 'send' }
        });
        if (error) throw error;
        if (data?.success) {
          setOtpSent(true);
          setOtpCountdown(30);
          setTimeout(() => otpRefs.current[0]?.focus(), 100);
        } else {
          setOtpError(data?.error || 'Failed to send OTP');
        }
      }
    } catch (err: unknown) {
      console.error('OTP send error:', err);
      // Show error — do NOT auto-verify
      setOtpError('OTP service unavailable. Please ensure Admin Panel is running with WhatsApp connected, then try again.');
    } finally {
      setOtpLoading(false);
    }
  };

  const verifyOTP = async () => {
    const code = otpCode.join('');
    if (code.length !== 6) { setOtpError('Enter the complete 6-digit code'); return; }
    setOtpLoading(true);
    setOtpError('');

    try {
      if (ADMIN_API_BASE) {
        const res = await fetch(`${ADMIN_API_BASE}/api/otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'verify', phone: `+91${formData.ownerPhone.replace(/\D/g, '')}`, code }),
        });
        const data = await res.json();
        if (data.success) {
          setOtpVerified(true);
          setOtpError('');
        } else {
          setOtpError(data.error || 'Invalid OTP');
        }
      } else {
        const { data, error } = await supabase.functions.invoke('send-otp', {
          body: { phone: `+91${formData.ownerPhone.replace(/\D/g, '')}`, action: 'verify', code }
        });
        if (error) throw error;
        if (data?.success) {
          setOtpVerified(true);
        } else {
          setOtpError(data?.error || 'Invalid OTP');
        }
      }
    } catch {
      setOtpError('Verification failed. Please try again.');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleOtpChange = (i: number, v: string) => {
    if (!/^\d*$/.test(v)) return;
    const next = [...otpCode]; next[i] = v.slice(-1); setOtpCode(next);
    if (v && i < 5) otpRefs.current[i + 1]?.focus();
  };

  // ── Vehicle Functions ──
  const addVehicle = () => {
    setVehicles(prev => [...prev, { type: 'car', transmission: 'manual', make: '', model: '', year: '', registrationNumber: '', color: '' }]);
  };

  const removeVehicle = (index: number) => {
    if (vehicles.length > 1) setVehicles(prev => prev.filter((_, i) => i !== index));
  };

  const handleVehicleChange = (index: number, field: string, value: string) => {
    setVehicles(prev => {
      const newV = [...prev];
      newV[index] = { ...newV[index], [field]: value };
      return newV;
    });
  };

  // ── Submit ──
  const handleSubmit = async () => {
    setErrorMsg('');
    if (!formData.confirmAccurate || !formData.agreeTerms) {
      setErrorMsg('Please check both agreement boxes to submit.');
      return;
    }

    setIsSubmitting(true);
    try {
      // 1. Insert into school_applications with CORRECT column names
      const phone = formData.ownerPhone.replace(/\D/g, '');
      const { data: applicationData, error: appError } = await supabase
        .from('school_applications')
        .insert({
          applicant_phone: `+91${phone}`,
          applicant_name: formData.ownerName,
          applicant_email: formData.ownerEmail || null,
          applicant_dob: formData.ownerDob || null,
          applicant_gender: formData.ownerGender,
          applicant_aadhaar: formData.ownerAadhaar.replace(/\s/g, '') || null,
          applicant_pan: formData.ownerPan.toUpperCase() || null,
          school_name: formData.schoolName,
          school_type: formData.schoolType,
          rto_license_number: formData.rtoLicenseNumber || null,
          gst_number: formData.gstNumber || null,
          established_year: formData.yearEstablished ? parseInt(formData.yearEstablished) : null,
          description: formData.description || null,
          address: formData.address || null,
          city: formData.city,
          state: formData.state,
          pincode: formData.pinCode || null,
          school_phone: formData.schoolPhone || null,
          school_email: formData.schoolEmail || null,
          website: formData.website || null,
          status: 'pending',
        })
        .select()
        .single();

      if (appError) {
        console.error('Insert error:', appError);
        if (appError.message?.includes('row-level security') || appError.message?.includes('RLS')) {
          throw new Error('Database permission error. Please contact DriveShala support.');
        }
        throw new Error(appError.message || 'Failed to submit application');
      }

      const appId = applicationData.id;

      // 2. Upload documents to Supabase Storage + insert records
      const docEntries = [
        { file: docs.docRtoLicense, type: 'RTO License' },
        { file: docs.docPanCard, type: 'PAN Card' },
        { file: docs.docAadhaarCard, type: 'Aadhaar Card' },
        { file: docs.docGstCert, type: 'GST Certificate' },
        { file: docs.docBusinessReg, type: 'Business Registration' },
        { file: docs.docOwnerPhoto, type: 'Owner Photo' }
      ];

      for (const { file, type } of docEntries) {
        if (!file) continue;
        const ext = file.name.split('.').pop();
        const filePath = `${appId}/${type.replace(/\s/g, '_').toLowerCase()}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from('school-documents')
          .upload(filePath, file, { upsert: true });

        const fileUrl = uploadError ? '' : `school-documents/${filePath}`;

        await supabase.from('school_documents').insert({
          application_id: appId,
          document_type: type,
          file_url: fileUrl,
          file_name: file.name,
          file_size: file.size,
          mime_type: file.type,
        });
      }

      // 3. Insert vehicles
      const validVehicles = vehicles.filter(v => v.make && v.model);
      if (validVehicles.length > 0) {
        await supabase.from('vehicle_applications').insert(
          validVehicles.map(v => ({
            application_id: appId,
            vehicle_type: v.type,
            transmission_type: v.transmission,
            make: v.make,
            model: v.model,
            year: v.year ? parseInt(v.year) : null,
            registration_number: v.registrationNumber || null,
            color: v.color || null,
          }))
        );
      }

      // 4. Audit log
      await supabase.from('verification_audit_log').insert({
        application_id: appId,
        action: 'submitted',
        new_status: 'pending',
        notes: `Application submitted by ${formData.ownerName} (+91${phone}) via website`,
      });

      setIsSuccess(true);
    } catch (err: unknown) {
      console.error('Submit error:', err);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'An error occurred while submitting your application. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Success Screen ──
  if (isSuccess) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-12 text-center max-w-2xl mx-auto">
        <div className="w-20 h-20 bg-[#0A0A0A]/[0.06] rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-in">
          <CheckCircle className="w-10 h-10 text-[#0A0A0A]" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark mb-3 font-display">Application Submitted!</h2>
        <p className="text-gray-500 mb-2 text-base">Thank you for registering your school with DriveShala.</p>
        <p className="text-gray-400 mb-8 text-sm">Our team will review your information and documents within <strong className="text-brand-dark">48 hours</strong>. We'll notify you via WhatsApp.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => window.location.href = '/'}
            className="px-8 py-3 rounded-xl font-bold bg-[#0A0A0A] text-[#FAFAFA] hover:bg-[#1C1C1C] transition shadow-md text-[15px]"
          >
            Return to Home
          </button>
          <a href="tel:+919481453355" className="px-8 py-3 rounded-xl font-bold border-2 border-gray-200 text-brand-dark hover:border-[#0A0A0A] transition text-[15px] inline-flex items-center justify-center gap-2">
            <Phone size={16} /> Contact Support
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 sm:p-8 lg:p-10 max-w-4xl mx-auto">
      <StepIndicator
        currentStep={currentStep}
        steps={['School Info', 'Owner & OTP', 'Location', 'Documents', 'Vehicles', 'Review']}
      />

      <div className="mt-10 mb-8 min-h-[420px]">
        {errorMsg && (
          <div className="bg-[#0A0A0A]/[0.05] border-l-4 border-[#0A0A0A] p-4 mb-6 rounded-r-xl flex items-start gap-3">
            <AlertCircle className="text-[#0A0A0A] flex-shrink-0 mt-0.5" size={18} />
            <p className="text-[#0A0A0A] text-sm font-medium">{errorMsg}</p>
          </div>
        )}

        {/* ═══ STEP 1: School Info ═══ */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-dark font-display">School Basic Information</h2>
              <p className="text-gray-400 text-sm mt-1">Provide your driving school's registration details</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="School Name" required error={fieldErrors.schoolName}>
                <input type="text" name="schoolName" value={formData.schoolName} onChange={handleChange}
                  placeholder="e.g. Sri Ganesh Motor Driving School"
                  className={fieldErrors.schoolName ? inputErrorClass : inputClass} />
              </Field>
              <Field label="School Type" required>
                <div className="flex gap-2">
                  {[
                    { value: 'motor_training_school', label: 'RTO Licensed' },
                    { value: 'private', label: 'Private School' }
                  ].map(t => (
                    <button key={t.value} type="button" onClick={() => setFormData(p => ({ ...p, schoolType: t.value }))}
                      className={`flex-1 px-3 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${formData.schoolType === t.value
                        ? 'bg-[#0A0A0A] text-[#FAFAFA]/15 border-2 border-[#0A0A0A] text-brand-dark'
                        : 'bg-gray-50 border-2 border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </Field>
              <Field label="RTO License Number" required error={fieldErrors.rtoLicenseNumber}>
                <input type="text" name="rtoLicenseNumber" value={formData.rtoLicenseNumber} onChange={handleChange}
                  placeholder="MDS/KA-XX/YYYY" className={`${fieldErrors.rtoLicenseNumber ? inputErrorClass : inputClass} uppercase`} />
              </Field>
              <Field label="GST Number">
                <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange}
                  placeholder="22AAAAA0000A1Z5" maxLength={15} className={`${inputClass} uppercase`} />
              </Field>
              <Field label="Year Established" required error={fieldErrors.yearEstablished}>
                <input type="number" name="yearEstablished" value={formData.yearEstablished} onChange={handleChange}
                  placeholder="2010" min={1950} max={new Date().getFullYear()}
                  className={fieldErrors.yearEstablished ? inputErrorClass : inputClass} />
              </Field>
            </div>
            <Field label="Description">
              <textarea maxLength={500} name="description" value={formData.description} onChange={handleChange} rows={3}
                className={`${inputClass} resize-none`} placeholder="Brief description of your school, specializations..." />
              <p className="text-xs text-gray-400 mt-1 text-right">{formData.description.length}/500</p>
            </Field>
          </div>
        )}

        {/* ═══ STEP 2: Owner + OTP ═══ */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-dark font-display">Owner Details & Verification</h2>
              <p className="text-gray-400 text-sm mt-1">We'll verify your phone number via WhatsApp OTP</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Full Name (as per Aadhaar)" required error={fieldErrors.ownerName}>
                <input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange}
                  placeholder="Enter full name" className={fieldErrors.ownerName ? inputErrorClass : inputClass} />
              </Field>

              {/* Phone + OTP */}
              <Field label="Phone Number" required error={fieldErrors.ownerPhone}>
                <div className="flex gap-2">
                  <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-gray-200 bg-gray-100 text-gray-500 font-semibold text-sm">+91</span>
                  <input type="tel" name="ownerPhone" value={formData.ownerPhone}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setFormData(p => ({ ...p, ownerPhone: val }));
                      if (otpVerified) { setOtpVerified(false); setOtpSent(false); setOtpCode(['','','','','','']); }
                    }}
                    maxLength={10} placeholder="10-digit number"
                    className={`flex-1 px-4 py-3 rounded-r-xl bg-gray-50 border border-gray-200 focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#0A0A0A]/20 outline-none transition text-[15px] ${otpVerified ? 'bg-[#0A0A0A]/[0.06] border-[#0A0A0A]/20' : ''}`}
                    disabled={otpVerified} />
                  {otpVerified ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0A0A0A]/[0.06] text-[#0A0A0A] rounded-xl text-xs font-bold whitespace-nowrap">
                      <ShieldCheck size={14} /> Verified
                    </span>
                  ) : (
                    <button type="button" onClick={sendOTP} disabled={otpLoading || otpCountdown > 0 || formData.ownerPhone.length !== 10}
                      className="px-4 py-2 bg-[#0A0A0A] text-[#FAFAFA] rounded-xl text-xs font-bold hover:bg-[#1C1C1C] transition whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">
                      {otpLoading ? <Loader2 size={14} className="animate-spin" /> : otpCountdown > 0 ? `${otpCountdown}s` : otpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  )}
                </div>
              </Field>
            </div>

            {/* OTP Input */}
            {otpSent && !otpVerified && (
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 animate-fade-in">
                <p className="text-sm text-gray-600 mb-3">Enter the 6-digit code sent to your WhatsApp (+91 {formData.ownerPhone})</p>
                <div className="flex gap-2 mb-3 justify-center">
                  {otpCode.map((d, i) => (
                    <input key={i} ref={el => { otpRefs.current[i] = el; }} type="text" inputMode="numeric" maxLength={1} value={d}
                      onChange={e => handleOtpChange(i, e.target.value)}
                      onKeyDown={e => { if (e.key === 'Backspace' && !otpCode[i] && i > 0) otpRefs.current[i-1]?.focus(); }}
                      className={`w-12 h-14 text-center text-xl font-bold border-2 rounded-xl outline-none transition ${d ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA]/10 text-brand-dark' : 'border-gray-200 bg-white text-gray-700'} focus:border-[#0A0A0A]`} />
                  ))}
                </div>
                {otpError && <p className="text-[#0A0A0A] text-xs text-center mb-2">{otpError}</p>}
                <button type="button" onClick={verifyOTP} disabled={otpLoading || otpCode.join('').length !== 6}
                  className="w-full py-3 bg-[#0A0A0A] text-white rounded-xl font-bold hover:bg-black transition disabled:opacity-40 cursor-pointer flex items-center justify-center gap-2">
                  {otpLoading ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
                  {otpLoading ? 'Verifying...' : 'Verify OTP'}
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Email Address" required error={fieldErrors.ownerEmail}>
                <input type="email" name="ownerEmail" value={formData.ownerEmail} onChange={handleChange}
                  placeholder="owner@example.com" className={fieldErrors.ownerEmail ? inputErrorClass : inputClass} />
              </Field>
              <Field label="Date of Birth" required error={fieldErrors.ownerDob}>
                <input type="date" name="ownerDob" value={formData.ownerDob} onChange={handleChange}
                  className={fieldErrors.ownerDob ? inputErrorClass : inputClass} />
              </Field>
              <Field label="Gender" required>
                <div className="flex gap-2">
                  {['male', 'female', 'other'].map(g => (
                    <button key={g} type="button" onClick={() => setFormData(p => ({ ...p, ownerGender: g }))}
                      className={`flex-1 py-3 rounded-xl text-sm font-semibold transition capitalize cursor-pointer ${formData.ownerGender === g
                        ? 'bg-[#0A0A0A] text-[#FAFAFA]/15 border-2 border-[#0A0A0A] text-brand-dark'
                        : 'bg-gray-50 border-2 border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </Field>
              <div /> {/* spacer */}
              <Field label="Aadhaar Number" required error={fieldErrors.ownerAadhaar}>
                <input type="text" name="ownerAadhaar" value={formData.ownerAadhaar}
                  onChange={e => {
                    const v = e.target.value.replace(/\D/g, '').slice(0, 12);
                    setFormData(p => ({ ...p, ownerAadhaar: v }));
                  }}
                  maxLength={12} placeholder="12-digit Aadhaar number"
                  className={`${fieldErrors.ownerAadhaar ? inputErrorClass : inputClass} tracking-widest`} />
              </Field>
              <Field label="PAN Number" required error={fieldErrors.ownerPan}>
                <input type="text" name="ownerPan" value={formData.ownerPan}
                  onChange={e => setFormData(p => ({ ...p, ownerPan: e.target.value.toUpperCase().slice(0, 10) }))}
                  maxLength={10} placeholder="ABCDE1234F"
                  className={`${fieldErrors.ownerPan ? inputErrorClass : inputClass} uppercase`} />
              </Field>
            </div>
          </div>
        )}

        {/* ═══ STEP 3: Location ═══ */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-dark font-display">Location & Contact</h2>
              <p className="text-gray-400 text-sm mt-1">Physical address and contact details of your school</p>
            </div>
            <Field label="Full Address" required error={fieldErrors.address}>
              <textarea rows={2} name="address" value={formData.address} onChange={handleChange}
                placeholder="Building name, street, area, landmark"
                className={`${fieldErrors.address ? inputErrorClass : inputClass} resize-none`} />
            </Field>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Field label="City" required error={fieldErrors.city}>
                <input type="text" name="city" value={formData.city} onChange={handleChange}
                  placeholder="e.g. Udupi" className={fieldErrors.city ? inputErrorClass : inputClass} />
              </Field>
              <Field label="State" required error={fieldErrors.state}>
                <select name="state" value={formData.state} onChange={handleChange}
                  className={`${fieldErrors.state ? inputErrorClass : inputClass} cursor-pointer`}>
                  <option value="">Select State</option>
                  {INDIAN_STATES.map(st => <option key={st} value={st}>{st}</option>)}
                </select>
              </Field>
              <Field label="PIN Code" required error={fieldErrors.pinCode}>
                <input type="text" name="pinCode" value={formData.pinCode}
                  onChange={e => setFormData(p => ({ ...p, pinCode: e.target.value.replace(/\D/g, '').slice(0, 6) }))}
                  maxLength={6} placeholder="576101"
                  className={fieldErrors.pinCode ? inputErrorClass : inputClass} />
              </Field>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Field label="School Phone" required error={fieldErrors.schoolPhone}>
                <input type="tel" name="schoolPhone" value={formData.schoolPhone} onChange={handleChange}
                  placeholder="094814 53355" className={fieldErrors.schoolPhone ? inputErrorClass : inputClass} />
              </Field>
              <Field label="School Email" required error={fieldErrors.schoolEmail}>
                <input type="email" name="schoolEmail" value={formData.schoolEmail} onChange={handleChange}
                  placeholder="info@school.com" className={fieldErrors.schoolEmail ? inputErrorClass : inputClass} />
              </Field>
              <Field label="Website">
                <input type="url" name="website" value={formData.website} onChange={handleChange}
                  placeholder="https://www.yourschool.com" className={inputClass} />
              </Field>
            </div>
          </div>
        )}

        {/* ═══ STEP 4: Documents ═══ */}
        {currentStep === 4 && (
          <div className="animate-fade-in">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-dark font-display">Upload Documents</h2>
              <p className="text-gray-400 text-sm mt-1">Upload clear copies of your documents. Max 5MB per file. Accepted: PDF, JPG, PNG</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
              <FileUpload label="RTO License" required accept=".pdf,.jpg,.jpeg,.png" maxSizeMB={5} value={docs.docRtoLicense}
                onChange={(f) => { setDocs(p => ({...p, docRtoLicense: f})); setFieldErrors(p => { const n = {...p}; delete n.docRtoLicense; return n; }); }}
                onRemove={() => setDocs(p => ({...p, docRtoLicense: null}))} />
              <FileUpload label="Owner Aadhaar Card" required accept=".pdf,.jpg,.jpeg,.png" maxSizeMB={5} value={docs.docAadhaarCard}
                onChange={(f) => { setDocs(p => ({...p, docAadhaarCard: f})); setFieldErrors(p => { const n = {...p}; delete n.docAadhaarCard; return n; }); }}
                onRemove={() => setDocs(p => ({...p, docAadhaarCard: null}))} />
              <FileUpload label="Owner PAN Card" required accept=".pdf,.jpg,.jpeg,.png" maxSizeMB={5} value={docs.docPanCard}
                onChange={(f) => { setDocs(p => ({...p, docPanCard: f})); setFieldErrors(p => { const n = {...p}; delete n.docPanCard; return n; }); }}
                onRemove={() => setDocs(p => ({...p, docPanCard: null}))} />
              <FileUpload label="Owner Passport Photo" required accept=".jpg,.jpeg,.png" maxSizeMB={5} value={docs.docOwnerPhoto}
                onChange={(f) => { setDocs(p => ({...p, docOwnerPhoto: f})); setFieldErrors(p => { const n = {...p}; delete n.docOwnerPhoto; return n; }); }}
                onRemove={() => setDocs(p => ({...p, docOwnerPhoto: null}))} />
              <FileUpload label="GST Certificate" accept=".pdf,.jpg,.jpeg,.png" maxSizeMB={5} value={docs.docGstCert}
                onChange={(f) => setDocs(p => ({...p, docGstCert: f}))}
                onRemove={() => setDocs(p => ({...p, docGstCert: null}))} />
              <FileUpload label="Business Registration" accept=".pdf,.jpg,.jpeg,.png" maxSizeMB={5} value={docs.docBusinessReg}
                onChange={(f) => setDocs(p => ({...p, docBusinessReg: f}))}
                onRemove={() => setDocs(p => ({...p, docBusinessReg: null}))} />
            </div>
            {(fieldErrors.docRtoLicense || fieldErrors.docPanCard || fieldErrors.docAadhaarCard || fieldErrors.docOwnerPhoto) && (
              <div className="mt-4 bg-[#0A0A0A]/[0.05] border-l-4 border-[#0A0A0A] p-3 rounded-r-xl">
                <p className="text-[#0A0A0A] text-sm font-medium">Please upload all required documents marked with *</p>
              </div>
            )}
          </div>
        )}

        {/* ═══ STEP 5: Vehicles ═══ */}
        {currentStep === 5 && (
          <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-brand-dark font-display">Vehicle Information</h2>
                <p className="text-gray-400 text-sm mt-1">Add your training vehicles (minimum 1 required)</p>
              </div>
              <button type="button" onClick={addVehicle}
                className="flex items-center gap-2 text-brand-dark bg-[#0A0A0A] text-[#FAFAFA] px-4 py-2.5 rounded-xl font-bold hover:bg-[#1C1C1C] transition text-sm cursor-pointer self-start">
                <Plus size={16} /> Add Vehicle
              </button>
            </div>

            <div className="space-y-5">
              {vehicles.map((vehicle, idx) => (
                <div key={idx} className="p-5 rounded-xl border border-gray-200 bg-gray-50/50 relative">
                  {vehicles.length > 1 && (
                    <button type="button" onClick={() => removeVehicle(idx)} className="absolute top-3 right-3 text-gray-400 hover:text-[#0A0A0A] transition p-2 cursor-pointer">
                      <Trash2 size={18} />
                    </button>
                  )}
                  <h3 className="text-base font-bold text-brand-dark mb-4">Vehicle #{idx + 1}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Type</label>
                      <select value={vehicle.type} onChange={e => handleVehicleChange(idx, 'type', e.target.value)} className={`${inputClass} cursor-pointer`}>
                        <option value="car">Car (LMV)</option>
                        <option value="bike">Two Wheeler</option>
                        <option value="truck">Truck (HMV)</option>
                        <option value="bus">Bus</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Transmission</label>
                      <select value={vehicle.transmission} onChange={e => handleVehicleChange(idx, 'transmission', e.target.value)} className={`${inputClass} cursor-pointer`}>
                        <option value="manual">Manual</option>
                        <option value="automatic">Automatic</option>
                      </select>
                    </div>
                    <Field label="Make/Brand" required={idx === 0} error={idx === 0 ? fieldErrors['vehicle_make_0'] : undefined}>
                      <input type="text" value={vehicle.make} onChange={e => handleVehicleChange(idx, 'make', e.target.value)}
                        placeholder="e.g. Maruti Suzuki" className={idx === 0 && fieldErrors['vehicle_make_0'] ? inputErrorClass : inputClass} />
                    </Field>
                    <Field label="Model" required={idx === 0} error={idx === 0 ? fieldErrors['vehicle_model_0'] : undefined}>
                      <input type="text" value={vehicle.model} onChange={e => handleVehicleChange(idx, 'model', e.target.value)}
                        placeholder="e.g. Swift" className={idx === 0 && fieldErrors['vehicle_model_0'] ? inputErrorClass : inputClass} />
                    </Field>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Year</label>
                      <input type="number" value={vehicle.year} onChange={e => handleVehicleChange(idx, 'year', e.target.value)}
                        placeholder="YYYY" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Reg. Number</label>
                      <input type="text" value={vehicle.registrationNumber} onChange={e => handleVehicleChange(idx, 'registrationNumber', e.target.value)}
                        placeholder="KA 20 AB 1234" className={`${inputClass} uppercase`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ STEP 6: Review ═══ */}
        {currentStep === 6 && (
          <div className="animate-fade-in">
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-dark mb-6 font-display">Review & Submit</h2>

            <div className="space-y-4 mb-6">
              {/* School Info */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">School Information</h3>
                  <button type="button" onClick={() => setCurrentStep(1)} className="text-xs text-[#0A0A0A] font-bold hover:underline cursor-pointer">Edit</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                  <div><span className="block text-gray-400 text-xs">Name</span><span className="font-semibold text-brand-dark">{formData.schoolName}</span></div>
                  <div><span className="block text-gray-400 text-xs">RTO License</span><span className="font-semibold text-brand-dark uppercase">{formData.rtoLicenseNumber}</span></div>
                  <div><span className="block text-gray-400 text-xs">Type</span><span className="font-semibold text-brand-dark">{formData.schoolType === 'motor_training_school' ? 'RTO Licensed' : 'Private'}</span></div>
                  {formData.yearEstablished && <div><span className="block text-gray-400 text-xs">Est.</span><span className="font-semibold text-brand-dark">{formData.yearEstablished}</span></div>}
                </div>
              </div>

              {/* Owner Info */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Owner Details</h3>
                  <button type="button" onClick={() => setCurrentStep(2)} className="text-xs text-[#0A0A0A] font-bold hover:underline cursor-pointer">Edit</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                  <div><span className="block text-gray-400 text-xs">Name</span><span className="font-semibold text-brand-dark">{formData.ownerName}</span></div>
                  <div><span className="block text-gray-400 text-xs">Phone</span><span className="font-semibold text-brand-dark">+91 {formData.ownerPhone} {otpVerified && '✓'}</span></div>
                  <div><span className="block text-gray-400 text-xs">Email</span><span className="font-semibold text-brand-dark">{formData.ownerEmail}</span></div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Location</h3>
                  <button type="button" onClick={() => setCurrentStep(3)} className="text-xs text-[#0A0A0A] font-bold hover:underline cursor-pointer">Edit</button>
                </div>
                <p className="text-sm font-semibold text-brand-dark">{formData.address}</p>
                <p className="text-sm text-gray-500">{formData.city}, {formData.state} — {formData.pinCode}</p>
              </div>

              {/* Documents */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Documents</h3>
                  <button type="button" onClick={() => setCurrentStep(4)} className="text-xs text-[#0A0A0A] font-bold hover:underline cursor-pointer">Edit</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {docs.docRtoLicense && <span className="px-3 py-1 bg-[#0A0A0A]/[0.06] text-[#0A0A0A] rounded-full text-xs font-bold">RTO License ✓</span>}
                  {docs.docPanCard && <span className="px-3 py-1 bg-[#0A0A0A]/[0.06] text-[#0A0A0A] rounded-full text-xs font-bold">PAN ✓</span>}
                  {docs.docAadhaarCard && <span className="px-3 py-1 bg-[#0A0A0A]/[0.06] text-[#0A0A0A] rounded-full text-xs font-bold">Aadhaar ✓</span>}
                  {docs.docOwnerPhoto && <span className="px-3 py-1 bg-[#0A0A0A]/[0.06] text-[#0A0A0A] rounded-full text-xs font-bold">Photo ✓</span>}
                  {docs.docGstCert && <span className="px-3 py-1 bg-[#0A0A0A]/10 text-[#0A0A0A] rounded-full text-xs font-bold">GST ✓</span>}
                  {docs.docBusinessReg && <span className="px-3 py-1 bg-[#0A0A0A]/10 text-[#0A0A0A] rounded-full text-xs font-bold">Business Reg ✓</span>}
                </div>
              </div>

              {/* Vehicles */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Vehicles ({vehicles.length})</h3>
                  <button type="button" onClick={() => setCurrentStep(5)} className="text-xs text-[#0A0A0A] font-bold hover:underline cursor-pointer">Edit</button>
                </div>
                <div className="space-y-1">
                  {vehicles.filter(v => v.make).map((v, i) => (
                    <p key={i} className="text-sm"><span className="font-semibold text-brand-dark">{v.make} {v.model}</span> <span className="text-gray-400">• {v.type} • {v.transmission}</span></p>
                  ))}
                </div>
              </div>
            </div>

            {/* Agreement */}
            <div className="space-y-3 bg-white p-5 border-2 border-gray-200 rounded-xl">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="confirmAccurate" checked={formData.confirmAccurate} onChange={handleChange} className="mt-1 w-5 h-5 accent-[#0A0A0A] cursor-pointer" />
                <span className="text-gray-700 text-sm leading-relaxed">I confirm that all information provided is accurate and I possess the original documents for verification.</span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} className="mt-1 w-5 h-5 accent-[#0A0A0A] cursor-pointer" />
                <span className="text-gray-700 text-sm leading-relaxed">I agree to DriveShala's <a href="/terms" className="text-[#0A0A0A] font-semibold hover:underline" target="_blank">Terms of Service</a> and <a href="/privacy" className="text-[#0A0A0A] font-semibold hover:underline" target="_blank">Privacy Policy</a>.</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* ═══ Navigation ═══ */}
      <div className="flex items-center justify-between pt-6 border-t border-gray-200">
        <button type="button" onClick={handlePrev} disabled={currentStep === 1 || isSubmitting}
          className={`flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl font-bold transition text-sm cursor-pointer ${
            currentStep === 1 || isSubmitting ? 'text-gray-400 bg-gray-100 cursor-not-allowed' : 'text-brand-dark bg-gray-100 hover:bg-gray-200'
          }`}>
          <ArrowLeft size={18} /> Back
        </button>

        {currentStep < 6 ? (
          <button type="button" onClick={handleNext}
            className="flex items-center gap-2 px-6 sm:px-8 py-3 rounded-xl font-bold bg-[#0A0A0A] text-[#0A0A0A] hover:bg-[#1C1C1C] transition shadow-md text-sm cursor-pointer">
            Next Step <ArrowRight size={18} />
          </button>
        ) : (
          <button type="button" onClick={handleSubmit} disabled={isSubmitting}
            className={`flex items-center gap-2 px-6 sm:px-8 py-3 rounded-xl font-bold transition shadow-md text-sm cursor-pointer ${
              isSubmitting ? 'bg-gray-400 text-white cursor-not-allowed' : 'bg-[#0A0A0A] text-white hover:bg-black'
            }`}>
            {isSubmitting ? (
              <><Loader2 size={18} className="animate-spin" /> Submitting...</>
            ) : (
              <>Submit Application <CheckCircle size={18} /></>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
