import React, { useState } from 'react';
import { Button } from '../components/button';
import { Badge } from '../components/badge';
import { 
  Phone, 
  Mail, 
  Calendar,
  User,
  Copy,
  ChevronDown,
  ChevronRight,
  Edit,
  MoreVertical
} from 'lucide-react';
import { toast } from 'sonner';
import LeadManagementModal from '../components/LeadManagementModal';

// TypeScript interfaces
interface Applicant {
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
}

interface CollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

// Collapsible Section Component
const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ 
  title, 
  children, 
  isOpen, 
  onToggle 
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <div 
        className="flex items-center justify-between p-6 cursor-pointer"
        onClick={onToggle}
      >
        <h3 className="text-base font-semibold text-[#353740]">{title}</h3>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0 hover:bg-[#f9faff]"
        >
          {isOpen ? (
            <ChevronDown className="h-4 w-4 text-[#2f52eb]" />
          ) : (
            <ChevronRight className="h-4 w-4 text-[#2f52eb]" />
          )}
        </Button>
      </div>
      {isOpen && (
        <div className="px-6 pb-6">
          {children}
        </div>
      )}
    </div>
  );
};

// Toggle Switch Component
const ToggleSwitch: React.FC<{ 
  isOn: boolean; 
  onToggle: () => void;
}> = ({ isOn, onToggle }) => {
  return (
    <div 
      className={`relative w-[36.667px] h-[20px] rounded-[8332.5px] cursor-pointer transition-colors ${
        isOn ? 'bg-[#2f52eb]' : 'bg-[#edeef0]'
      }`}
      onClick={onToggle}
    >
      <div 
        className={`absolute w-[16.667px] h-[16.667px] bg-white rounded-[33.333px] shadow-[0px_0.833px_0.417px_0.042px_rgba(29,41,61,0.02)] transition-transform ${
          isOn ? 'translate-x-[18px]' : 'translate-x-[1.67px]'
        } top-[1.67px]`}
      />
    </div>
  );
};

// Admin Left Navigation Component
const AdminLeftNav: React.FC = () => {
  return (
    <div className="bg-white h-[1024px] w-[237px] pt-[85px] pb-[10px] flex flex-col">
      {/* Home */}
      <div className="flex items-center gap-[10px] pl-[20px] pr-0 py-[17px]">
        <div className="w-[16px] h-[16px] flex items-center justify-center">
          <div className="w-[14px] h-[14px] bg-[#9ea0a6] rounded-sm"></div>
        </div>
        <span className="text-[14px] font-medium text-[#9ea0a6]">Home</span>
      </div>

      {/* Loans Section */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between px-0 py-[16px]">
          <div className="flex items-center gap-[10px] pl-[20px] pr-0 py-0">
            <div className="w-[16px] h-[16px] flex items-center justify-center">
              <div className="w-[14px] h-[14px] bg-[#7c7e84] rounded-sm"></div>
            </div>
            <span className="text-[14px] font-semibold text-[#7c7e84]">Loans</span>
          </div>
          <div className="pr-[10px]">
            <ChevronDown className="w-[20px] h-[20px] text-[#7c7e84]" />
          </div>
        </div>

        {/* Dashboard */}
        <div className="flex items-center pl-[40px] pr-0 py-[16px]">
          <span className="text-[14px] font-medium text-[#9ea0a6]">Dashboard</span>
        </div>

        {/* Loan applicants - Active */}
        <div className="bg-[#eaeefd] flex items-center pl-[40px] pr-0 py-[16px] relative">
          <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-[#2f52eb]"></div>
          <span className="text-[14px] font-semibold text-[#2f52eb]">Loan applicants</span>
        </div>

        {/* Lenders */}
        <div className="flex items-center pl-[40px] pr-0 py-[16px]">
          <span className="text-[14px] font-medium text-[#9ea0a6]">Lenders</span>
        </div>

        {/* Payouts */}
        <div className="flex items-center pl-[40px] pr-0 py-[16px]">
          <span className="text-[14px] font-medium text-[#9ea0a6]">Payouts</span>
        </div>
      </div>

      {/* Mutual funds */}
      <div className="flex items-center justify-between px-0 py-[16px]">
        <div className="flex items-center gap-[10px] pl-[20px] pr-0 py-0">
          <div className="w-[16px] h-[16px] flex items-center justify-center">
            <div className="w-[14px] h-[14px] bg-[#9ea0a6] rounded-sm"></div>
          </div>
          <span className="text-[14px] font-medium text-[#9ea0a6]">Mutual funds</span>
        </div>
        <div className="pr-[10px]">
          <ChevronDown className="w-[20px] h-[20px] text-[#9ea0a6]" />
        </div>
      </div>

      {/* Partners */}
      <div className="flex items-center justify-between px-0 py-[16px]">
        <div className="flex items-center gap-[10px] pl-[20px] pr-0 py-0">
          <div className="w-[16px] h-[16px] flex items-center justify-center">
            <div className="w-[14px] h-[14px] bg-[#9ea0a6] rounded-sm"></div>
          </div>
          <span className="text-[14px] font-medium text-[#9ea0a6]">Partners</span>
        </div>
        <div className="pr-[10px]">
          <ChevronDown className="w-[20px] h-[20px] text-[#9ea0a6]" />
        </div>
      </div>
    </div>
  );
};

// Main Component
const LoanApplicantDetailPage: React.FC = () => {
  const [isDNDOn, setIsDNDOn] = useState(false);
  const [isLeadManagementModalOpen, setIsLeadManagementModalOpen] = useState(false);
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
    remarks: false,
    documents: false,
    lenders: false,
    coApplicant: false,
    sourceDetails: false
  });

  // Mock applicant data
  const applicant: Applicant = {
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
    applicationId: 'LA001'
  };

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(applicant.email);
    toast.success('Email copied to clipboard');
  };

  return (
    <div className="bg-[#f9faff] min-h-screen">
      {/* Header */}
      <div className="bg-[#142263] h-[75px] flex items-center justify-between px-[28px] py-[21px]">
        <div className="h-[23px] w-[120px] bg-white rounded"></div>
        <div className="flex items-center gap-3">
          <div className="bg-[#9faff6] rounded-full w-8 h-8"></div>
          <div className="text-white">
            <div className="text-sm font-semibold">Yash Gupta</div>
            <div className="text-xs text-[#9faff6]">Admin</div>
          </div>
          <ChevronDown className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white h-[46px] shadow-sm flex items-center px-6">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-[#5d5f66] font-medium">Loans</span>
          <ChevronRight className="w-4 h-4 text-[#5d5f66]" />
          <span className="text-[#5d5f66] font-medium">Loan application</span>
          <ChevronRight className="w-4 h-4 text-[#5d5f66]" />
          <span className="text-[#7c7e84]">Applicant details</span>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <AdminLeftNav />

        {/* Main Content */}
        <div className="flex-1 p-6 space-y-4">
          {/* Applicant Header Card */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-[#ecf5ff] rounded-full w-11 h-11 flex items-center justify-center">
                  <User className="w-7 h-7 text-[#2f52eb]" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-xl font-semibold text-[#131727]">
                      {applicant.firstName} {applicant.lastName}
                    </h1>
                    <Badge className="bg-[#e6e6ef] text-[#1a2d81] border-[#c7d7f3]">
                      {applicant.applicationStatus}
                    </Badge>
                    <Button 
                      variant="ghost" 
                      onClick={() => setIsLeadManagementModalOpen(true)}
                      className="text-[#2f52eb] hover:text-[#1e3a8a] p-0 h-auto font-semibold"
                    >
                      Lead management
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#5d5f66]" />
                      <span className="text-sm text-[#5d5f66]">{applicant.mobileNo}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#5d5f66]" />
                      <span className="text-sm text-[#5d5f66]">{applicant.email}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleCopyEmail}
                        className="h-5 w-5 p-0"
                      >
                        <Copy className="h-4 w-4 text-[#2f52eb]" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#7c7e84]" />
                      <span className="text-sm text-[#7c7e84]">Joined date:</span>
                      <span className="text-sm text-[#5d5f66]">9 Mar 2025</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-4">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#7c7e84]">DND</span>
                    <ToggleSwitch isOn={isDNDOn} onToggle={() => setIsDNDOn(!isDNDOn)} />
                  </div>
                  <Button variant="outline" size="sm" className="h-9 w-9 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#7c7e84]" />
                  <span className="text-sm text-[#7c7e84]">RM name:</span>
                  <span className="text-sm font-medium text-[#5d5f66]">{applicant.loanRM}</span>
                  <Button variant="ghost" size="sm" className="h-4 w-4 p-0">
                    <Edit className="h-3 w-3 text-[#2f52eb]" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-[#7c7e84]">Sanction amount</div>
                  <div className="text-xl font-semibold text-[#131727]">₹2,89,447.22</div>
                </div>
                <div className="bg-[#e9fbf6] rounded-full w-9 h-9 flex items-center justify-center">
                  <div className="w-5 h-5 bg-green-500 rounded"></div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-[#7c7e84]">Disbursed amount</div>
                  <div className="text-xl font-semibold text-[#131727]">₹1,00,000.00</div>
                </div>
                <div className="bg-[#e9fbf6] rounded-full w-9 h-9 flex items-center justify-center">
                  <div className="w-5 h-5 bg-green-500 rounded"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Application Details Section */}
          <div className="bg-[#ecf5ff] rounded-lg p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#131727]">Application details</h2>
              <Button variant="outline" size="sm" className="h-7 w-7 p-0">
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Collapsible Sections */}
          <div className="space-y-4">
            <CollapsibleSection
              title="Remarks"
              isOpen={openSections.remarks}
              onToggle={() => toggleSection('remarks')}
            >
              <div className="text-sm text-[#5d5f66]">
                No remarks available for this applicant.
              </div>
            </CollapsibleSection>

            <CollapsibleSection
              title="Documents"
              isOpen={openSections.documents}
              onToggle={() => toggleSection('documents')}
            >
              <div className="text-sm text-[#5d5f66]">
                Document upload section will be implemented here.
              </div>
            </CollapsibleSection>

            <CollapsibleSection
              title="Lenders"
              isOpen={openSections.lenders}
              onToggle={() => toggleSection('lenders')}
            >
              <div className="text-sm text-[#5d5f66]">
                Lender information will be displayed here.
              </div>
            </CollapsibleSection>

            <CollapsibleSection
              title="Co-applicant details"
              isOpen={openSections.coApplicant}
              onToggle={() => toggleSection('coApplicant')}
            >
              <div className="text-sm text-[#5d5f66]">
                Co-applicant information will be shown here.
              </div>
            </CollapsibleSection>

            <CollapsibleSection
              title="Source details"
              isOpen={openSections.sourceDetails}
              onToggle={() => toggleSection('sourceDetails')}
            >
              <div className="text-sm text-[#5d5f66]">
                Source information: {applicant.applicantSource}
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
};

export default LoanApplicantDetailPage;
