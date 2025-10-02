import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LeadManagementModal from '@/components/ui/LeadManagementModal';
import {
  Phone,
  Mail,
  Calendar,
  User,
  Copy,
  ChevronDown,
  ChevronRight,
  Edit,
  MoreVertical,
} from 'lucide-react';
import { toast } from 'sonner';

// Mock data for loan applicants (same as in listing)
const mockApplicants = [
  {
    id: 1,
    firstName: 'Aniruddha',
    lastName: 'Brar',
    email: 'aniruddhabrar345@gmail.com',
    mobileNo: '9987563423',
    loanRequired: '₹5,00,000',
    applicantSource: 'Direct Website',
    targetIntake: 'Fall 2025',
    countryOfStudy: 'USA',
    course: 'MBA',
    loanRM: 'Shloka Mehta',
    loanAdvisor: 'Mike Johnson',
    applicationStatus: 'SQL qualified',
    lenderStatus: 'Under Review',
    reLoginCount: 2,
    city: 'Mumbai',
    admitStatus: 'Admitted',
    programOfStudy: 'Full Time',
    followUpAt: '2025-01-20',
    createdDate: '2025-01-15',
    applicationId: 'LA001',
    joinedDate: '9 Mar 2025',
    sanctionAmount: '₹2,89,447.22',
    disbursedAmount: '₹1,00,000.00',
    // Additional details for detail page
    dateOfBirth: '1995-06-15',
    gender: 'Male',
    address: '123 MG Road, Mumbai, Maharashtra 400001',
    fatherName: 'Robert Doe',
    motherName: 'Mary Doe',
    emergencyContact: '+91 98765 43212',
    passportNumber: 'A1234567',
    visaStatus: 'Applied',
    universityName: 'Harvard Business School',
    courseDuration: '2 years',
    tuitionFees: '₹45,00,000',
    livingExpenses: '₹15,00,000',
    totalCost: '₹60,00,000',
    familyIncome: '₹25,00,000',
    coApplicantName: 'Robert Doe',
    coApplicantRelation: 'Father',
    documents: [
      { name: 'Passport Copy', status: 'Uploaded', uploadedDate: '2025-01-10' },
      { name: 'Academic Transcripts', status: 'Uploaded', uploadedDate: '2025-01-12' },
      { name: 'Bank Statements', status: 'Pending', uploadedDate: null },
      { name: 'Income Certificate', status: 'Uploaded', uploadedDate: '2025-01-14' },
      { name: 'Admission Letter', status: 'Uploaded', uploadedDate: '2025-01-15' },
    ],
    statusHistory: [
      { status: 'Application Submitted', date: '2025-01-15', updatedBy: 'System' },
      { status: 'Document Verification', date: '2025-01-16', updatedBy: 'Sarah Wilson' },
      { status: 'Under Review', date: '2025-01-18', updatedBy: 'Mike Johnson' },
    ],
  },
];

// Toggle Switch Component
const ToggleSwitch = ({ isOn, onToggle }: { isOn: boolean; onToggle: () => void }) => {
  return (
    <div
      className={`relative w-9 h-5 rounded-full cursor-pointer transition-colors ${
        isOn ? 'bg-[#2f52eb]' : 'bg-[#edeef0]'
      }`}
      onClick={onToggle}
    >
      <div
        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
          isOn ? 'translate-x-4' : 'translate-x-0'
        }`}
      />
    </div>
  );
};

// Collapsible Section Component
const CollapsibleSection = ({
  title,
  children,
  isOpen,
  onToggle,
}: {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}) => {
  return (
    <div className='bg-white border border-gray-200 rounded-lg'>
      <div className='flex items-center justify-between p-6 cursor-pointer' onClick={onToggle}>
        <h3 className='text-base font-semibold text-[#353740]'>{title}</h3>
        <Button variant='ghost' size='sm' className='h-7 w-7 p-0 hover:bg-[#f9faff]'>
          {isOpen ? (
            <ChevronDown className='h-4 w-4 text-[#2f52eb]' />
          ) : (
            <ChevronRight className='h-4 w-4 text-[#2f52eb]' />
          )}
        </Button>
      </div>
      {isOpen && <div className='px-6 pb-6'>{children}</div>}
    </div>
  );
};

interface LoanApplicant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  mobileNo: string;
  loanRequired: string;
  applicantSource: string;
  targetIntake: string;
  countryOfStudy: string;
  course: string;
  loanRM: string;
  loanAdvisor: string;
  applicationStatus: string;
  lenderStatus: string;
  reLoginCount: number;
  city: string;
  admitStatus: string;
  programOfStudy: string;
  followUpAt: string;
  createdDate: string;
  applicationId: string;
  joinedDate: string;
  sanctionAmount: string;
  disbursedAmount: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  fatherName: string;
  motherName: string;
  emergencyContact: string;
  passportNumber: string;
  visaStatus: string;
  universityName: string;
  courseDuration: string;
  tuitionFees: string;
  livingExpenses: string;
  totalCost: string;
  familyIncome: string;
  coApplicantName: string;
  coApplicantRelation: string;
  documents: Array<{ name: string; status: string; uploadedDate: string | null }>;
  statusHistory: Array<{ status: string; date: string; updatedBy: string }>;
}

export default function LoanApplicantDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [applicant, setApplicant] = useState<LoanApplicant | null>(null);
  const [isDNDOn, setIsDNDOn] = useState(false);
  const [isLeadManagementModalOpen, setIsLeadManagementModalOpen] = useState(false);
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
    remarks: false,
    documents: false,
    lenders: false,
    coApplicant: false,
    sourceDetails: false,
  });

  useEffect(() => {
    if (id) {
      const foundApplicant = mockApplicants.find(app => app.id === parseInt(id));
      if (foundApplicant) {
        setApplicant(foundApplicant);
      } else {
        toast.error('Applicant not found');
        navigate('/loans/applicants');
      }
    }
  }, [id, navigate]);

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleCopyEmail = () => {
    if (applicant?.email) {
      navigator.clipboard.writeText(applicant.email);
      toast.success('Email copied to clipboard');
    }
  };

  if (!applicant) {
    return (
      <div className='min-h-screen bg-[#f9faff] flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-32 w-32 border-b-2 border-[#2f52eb] mx-auto'></div>
          <p className='mt-4 text-gray-600'>Loading applicant details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-[#f9faff]'>
      {/* Breadcrumb */}
      <div className='bg-white border-b border-gray-200 px-6 py-3'>
        <div className='flex items-center gap-2 text-sm'>
          <span className='text-[#5d5f66] font-medium'>Loans</span>
          <ChevronRight className='h-4 w-4 text-gray-400' />
          <span className='text-[#5d5f66] font-medium'>Loan application</span>
          <ChevronRight className='h-4 w-4 text-gray-400' />
          <span className='text-[#7c7e84]'>Applicant details</span>
        </div>
      </div>

      {/* Main Content */}
      <div className='p-6'>
        <div className='max-w-7xl mx-auto space-y-6'>
          {/* Applicant Header Card */}
          <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-100'>
            <div className='flex items-start justify-between'>
              {/* Left side - Applicant Info */}
              <div className='flex items-start gap-4'>
                <div className='bg-[#ecf5ff] rounded-full p-2'>
                  <User className='h-7 w-7 text-[#2f52eb]' />
                </div>
                <div className='space-y-3'>
                  <div className='flex items-center gap-3'>
                    <h1 className='text-xl font-semibold text-[#131727]'>
                      {applicant.firstName} {applicant.lastName}
                    </h1>
                    <Badge className='bg-[#e6e6ef] text-[#1a2d81] border-[#e6e6ef] text-xs px-2 py-1'>
                      {applicant.applicationStatus}
                    </Badge>
                    <Button
                      variant='ghost'
                      onClick={() => setIsLeadManagementModalOpen(true)}
                      className='text-[#2f52eb] hover:text-[#1e3a8a] p-0 h-auto font-semibold'
                    >
                      Lead management
                      <ChevronRight className='h-4 w-4 ml-1' />
                    </Button>
                  </div>

                  <div className='space-y-2'>
                    <div className='flex items-center gap-2'>
                      <Phone className='h-4 w-4 text-gray-500' />
                      <span className='text-sm text-[#5d5f66]'>{applicant.mobileNo}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Mail className='h-4 w-4 text-gray-500' />
                      <span className='text-sm text-[#5d5f66]'>{applicant.email}</span>
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={handleCopyEmail}
                        className='h-5 w-5 p-0 hover:bg-gray-100'
                      >
                        <Copy className='h-4 w-4 text-gray-500' />
                      </Button>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Calendar className='h-4 w-4 text-gray-500' />
                      <span className='text-sm text-[#7c7e84]'>Joined date:</span>
                      <span className='text-sm text-[#5d5f66]'>{applicant.joinedDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right side - Controls */}
              <div className='flex flex-col items-end gap-4'>
                <div className='flex items-center gap-6'>
                  <div className='flex items-center gap-2'>
                    <span className='text-xs font-medium text-[#7c7e84]'>DND</span>
                    <ToggleSwitch isOn={isDNDOn} onToggle={() => setIsDNDOn(!isDNDOn)} />
                  </div>
                  <Button
                    variant='outline'
                    size='sm'
                    className='h-9 w-9 p-0 border-[#2f52eb] hover:bg-[#f0f4ff]'
                  >
                    <MoreVertical className='h-4 w-4 text-[#2f52eb]' />
                  </Button>
                </div>

                <div className='flex items-center gap-2'>
                  <User className='h-4 w-4 text-gray-500' />
                  <span className='text-sm text-[#7c7e84]'>RM name:</span>
                  <span className='text-sm font-medium text-[#5d5f66]'>{applicant.loanRM}</span>
                  <Button variant='ghost' size='sm' className='h-4 w-4 p-0 hover:bg-gray-100'>
                    <Edit className='h-3 w-3 text-[#2f52eb]' />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Amount Cards */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='bg-white rounded-lg p-3 shadow-sm border border-gray-100'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-[#7c7e84]'>Sanction amount</p>
                  <p className='text-xl font-semibold text-[#131727]'>{applicant.sanctionAmount}</p>
                </div>
                <div className='bg-[#e9fbf6] rounded-full p-2'>
                  <div className='h-5 w-5 bg-green-500 rounded-full flex items-center justify-center'>
                    <span className='text-white text-xs'>₹</span>
                  </div>
                </div>
              </div>
            </div>

            <div className='bg-white rounded-lg p-3 shadow-sm border border-gray-100'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-[#7c7e84]'>Disbursed amount</p>
                  <p className='text-xl font-semibold text-[#131727]'>
                    {applicant.disbursedAmount}
                  </p>
                </div>
                <div className='bg-[#e9fbf6] rounded-full p-2'>
                  <div className='h-5 w-5 bg-green-500 rounded-full flex items-center justify-center'>
                    <span className='text-white text-xs'>₹</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Application Details Section */}
          <div className='bg-[#ecf5ff] rounded-lg p-6'>
            <div className='flex items-center justify-between'>
              <h2 className='text-base font-semibold text-[#131727]'>Application details</h2>
              <Button variant='ghost' size='sm' className='h-7 w-7 p-0 hover:bg-white/50'>
                <ChevronDown className='h-4 w-4 text-[#2f52eb]' />
              </Button>
            </div>
          </div>

          {/* Collapsible Sections */}
          <div className='space-y-4'>
            <CollapsibleSection
              title='Remarks'
              isOpen={openSections.remarks}
              onToggle={() => toggleSection('remarks')}
            >
              <div className='text-sm text-gray-600'>
                <p>No remarks available for this applicant.</p>
              </div>
            </CollapsibleSection>

            <CollapsibleSection
              title='Documents'
              isOpen={openSections.documents}
              onToggle={() => toggleSection('documents')}
            >
              <div className='space-y-3'>
                {applicant.documents.map((doc, index: number) => (
                  <div
                    key={index}
                    className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'
                  >
                    <div className='flex items-center gap-3'>
                      <div className='h-8 w-8 bg-gray-200 rounded flex items-center justify-center'>
                        <span className='text-xs font-medium text-gray-600'>DOC</span>
                      </div>
                      <div>
                        <p className='text-sm font-medium text-gray-900'>{doc.name}</p>
                        <p className='text-xs text-gray-500'>
                          {doc.uploadedDate ? `Uploaded on ${doc.uploadedDate}` : 'Not uploaded'}
                        </p>
                      </div>
                    </div>
                    <Badge
                      className={
                        doc.status === 'Uploaded'
                          ? 'bg-green-100 text-green-800 border-green-200'
                          : 'bg-yellow-100 text-yellow-800 border-yellow-200'
                      }
                    >
                      {doc.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CollapsibleSection>

            <CollapsibleSection
              title='Lenders'
              isOpen={openSections.lenders}
              onToggle={() => toggleSection('lenders')}
            >
              <div className='text-sm text-gray-600'>
                <p>No lender information available.</p>
              </div>
            </CollapsibleSection>

            <CollapsibleSection
              title="Co-applicant's details"
              isOpen={openSections.coApplicant}
              onToggle={() => toggleSection('coApplicant')}
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='text-sm font-medium text-gray-500'>Name</label>
                  <p className='text-sm text-gray-900'>{applicant.coApplicantName}</p>
                </div>
                <div>
                  <label className='text-sm font-medium text-gray-500'>Relation</label>
                  <p className='text-sm text-gray-900'>{applicant.coApplicantRelation}</p>
                </div>
              </div>
            </CollapsibleSection>

            <CollapsibleSection
              title='Source details'
              isOpen={openSections.sourceDetails}
              onToggle={() => toggleSection('sourceDetails')}
            >
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='text-sm font-medium text-gray-500'>Applicant Source</label>
                  <p className='text-sm text-gray-900'>{applicant.applicantSource}</p>
                </div>
                <div>
                  <label className='text-sm font-medium text-gray-500'>Application ID</label>
                  <p className='text-sm text-gray-900'>{applicant.applicationId}</p>
                </div>
              </div>
            </CollapsibleSection>
          </div>
        </div>
      </div>

      {/* Lead Management Modal */}
      <LeadManagementModal
        isOpen={isLeadManagementModalOpen}
        onClose={() => setIsLeadManagementModalOpen(false)}
        applicant={applicant}
      />
    </div>
  );
}
