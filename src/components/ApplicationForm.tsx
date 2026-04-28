'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import SearchableSelect from './SearchableSelect';
import FileUpload from './FileUpload';
import { Send, Loader2 } from 'lucide-react';

const DEPARTMENTS = [
  { value: 'Computer Science', label: 'Computer Science' },
  { value: 'Information Systems', label: 'Information Systems' },
  { value: 'Information Technology', label: 'Information Technology' },
  { value: 'Medical Informatics', label: 'Medical Informatics' },
  { value: 'Software Engineering', label: 'Software Engineering' },
  { value: 'Artificial Intelligence', label: 'Artificial Intelligence' }
];

const STUDY_LEVELS = [
  { value: '1st Year', label: '1st Year' },
  { value: '2nd Year', label: '2nd Year' },
  { value: '3rd Year', label: '3rd Year' },
  { value: '4th Year', label: '4th Year' },
  { value: 'Graduated', label: 'Graduated' }
];

const TECH_FIELDS = [
  { value: 'Back-end Development', label: 'Back-end Development' },
  { value: 'Front-end Development', label: 'Front-end Development' },
  { value: 'Mobile Development', label: 'Mobile Development' },
  { value: 'Data Science', label: 'Data Science' },
  { value: 'AI / Machine Learning', label: 'AI / Machine Learning' },
  { value: 'Cybersecurity', label: 'Cybersecurity' },
  { value: 'Cloud Computing', label: 'Cloud Computing' },
  { value: 'DevOps', label: 'DevOps' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'Game Development', label: 'Game Development' },
  { value: 'Embedded Systems', label: 'Embedded Systems' },
  { value: 'Blockchain', label: 'Blockchain' },
  { value: 'Other', label: 'Other' }
];

export default function ApplicationForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    studyLevel: '',
    department: '',
    techField: '',
    techFieldOther: '',
  });
  const [cvFile, setCvFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!cvFile) throw new Error('Please upload your CV');
      if (!formData.studyLevel) throw new Error('Please select your study level');
      if (!formData.department) throw new Error('Please select your department');
      if (!formData.techField) throw new Error('Please select your tech field');

      // 1. Upload CV to Supabase Storage
      const fileExt = cvFile.name.split('.').pop();
      const fileName = `${Date.now()}_${formData.fullName.replace(/\s+/g, '_')}.${fileExt}`;
      const filePath = `cvs/${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('cvs')
        .upload(filePath, cvFile);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('cvs')
        .getPublicUrl(filePath);

      // 2. Save Application to Database
      const { error: dbError } = await supabase
        .from('applications')
        .insert([{
          full_name: formData.fullName,
          phone_number: formData.phoneNumber,
          email: formData.email,
          study_level: formData.studyLevel,
          department: formData.department,
          tech_field: formData.techField,
          tech_field_other: formData.techField === 'Other' ? formData.techFieldOther : null,
          cv_url: publicUrl,
          cv_filename: cvFile.name
        }]);

      if (dbError) throw dbError;

      router.push('/success');
    } catch (err: any) {
      console.error('Submission error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="application-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              required
              placeholder="e.g. John Doe"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="e.g. john@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              required
              placeholder="e.g. +123456789"
              value={formData.phoneNumber}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Study Level</label>
            <SearchableSelect
              options={STUDY_LEVELS}
              value={formData.studyLevel}
              onChange={(val) => handleSelectChange('studyLevel', val)}
              placeholder="Select Study Level"
              isSearchable={false}
            />
          </div>

          <div className="form-group">
            <label>Department</label>
            <SearchableSelect
              options={DEPARTMENTS}
              value={formData.department}
              onChange={(val) => handleSelectChange('department', val)}
              placeholder="Select Department"
            />
          </div>

          <div className="form-group">
            <label>Tech Field</label>
            <SearchableSelect
              options={TECH_FIELDS}
              value={formData.techField}
              onChange={(val) => handleSelectChange('techField', val)}
              placeholder="Select Tech Field"
            />
          </div>

          {formData.techField === 'Other' && (
            <div className="form-group full-width animate-fade-in">
              <label htmlFor="techFieldOther">Specify Tech Field</label>
              <input
                type="text"
                id="techFieldOther"
                name="techFieldOther"
                required
                placeholder="Enter your field of expertise"
                value={formData.techFieldOther}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="form-group full-width">
            <label>Upload CV (PDF)</label>
            <FileUpload onFileSelect={setCvFile} maxSizeMB={10} />
          </div>
        </div>

        {error && <div className="form-error">{error}</div>}

        <button
          type="submit"
          disabled={loading}
          className={`btn btn-primary full-width submit-btn ${loading ? 'is-loading' : ''}`}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send size={20} />
              <span>Submit Application</span>
            </>
          )}
        </button>
      </form>

      {/* Full-screen Loading Overlay like Dashboard */}
      {loading && (
        <div className="form-loading-overlay animate-fade-in">
          <div className="loading-content animate-pulse">
            <div className="spinner"></div>
            <p>Uploading application...</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .application-form {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr 1fr;
          }
          .full-width {
            grid-column: span 2;
          }
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .submit-btn {
          margin-top: 1rem;
          padding: 1.125rem;
          font-size: 1.125rem;
          letter-spacing: 0.025em;
          position: relative;
          overflow: hidden;
          transition: all 0.3s;
        }

        .submit-btn.is-loading {
          background-color: var(--primary);
          color: white;
          opacity: 0.9;
        }

        .submit-btn.is-loading::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          transform: translateX(-100%);
          animation: shimmer 1.5s infinite cubic-bezier(0.4, 0, 0.2, 1);
        }

        .form-error {
          background: rgba(248, 113, 113, 0.1);
          border: 1px solid rgba(248, 113, 113, 0.2);
          color: var(--error);
          padding: 1.25rem;
          border-radius: 1rem;
          font-weight: 600;
          font-size: 0.9375rem;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }

        .form-loading-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .loading-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          color: var(--text-muted);
        }

        .spinner {
          width: 4rem;
          height: 4rem;
          border-radius: 50%;
          border: 4px solid rgba(255,255,255,0.1);
          border-top-color: var(--primary);
          animation: spin 1s infinite linear;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-fade-in {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }

        .full-width.btn {
          width: 100%;
        }
      `}</style>
    </>
  );
}
