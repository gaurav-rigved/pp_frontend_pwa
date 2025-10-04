import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoanApplicant {
  id: number;
  firstName: string;
  lastName: string;
  createdDate: string;
  mobileNo: string;
  email: string;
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
  applicationId: string;
}
import { Card, CardContent } from '../components/card';
import { Button } from '../components/button';
import { Input } from '../components/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/select';
import { Checkbox } from '../components/checkbox';
import {
  Search,
  Upload,
  Plus,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronUp,
  ChevronDown,
  Download,
  Filter,
} from 'lucide-react';
import ActionModal from '../components/action-modal';
import BulkActions from '../components/bulk-actions';
import { toast } from 'sonner';

// Mock data for loan applicants with all required fields matching Figma design
const mockApplicants = [
  {
    id: 1,
    firstName: 'Sanjeev',
    lastName: 'Shah',
    email: 'sayalishinde23@gmail.com',
    mobileNo: '9987563423',
    loanRequired: '₹15,00,000',
    applicantSource: 'meta_ads',
    targetIntake: 'Fall 26',
    countryOfStudy: 'UK',
    course: 'Bachelors/Undergraduate',
    loanRM: 'Aniruddha Sawant',
    loanAdvisor: 'Rabiya Sheikh',
    applicationStatus: 'New Lead',
    lenderStatus: 'Sanctioned',
    reLoginCount: 2,
    city: 'Mumbai',
    admitStatus: 'Not applied yet',
    programOfStudy: 'Engineering & Technology',
    followUpAt: '-',
    createdDate: '2025-08-28',
    applicationId: 'LA001',
  },
  {
    id: 2,
    firstName: 'Shloka',
    lastName: 'Mehta',
    email: 'shlokamehta@gmail.com',
    mobileNo: '898234567',
    loanRequired: '₹15,00,000',
    applicantSource: 'meta_ads',
    targetIntake: 'Fall 26',
    countryOfStudy: 'USA',
    course: 'MBA',
    loanRM: 'Aniruddha Sawant',
    loanAdvisor: 'Ramesh Patil',
    applicationStatus: 'MQL Abroad',
    lenderStatus: 'In Review',
    reLoginCount: 2,
    city: 'Delhi',
    admitStatus: 'Waitlisted',
    programOfStudy: 'Arts',
    followUpAt: '2025-08-20',
    createdDate: '2025-08-11',
    applicationId: 'LA002',
  },
  {
    id: 3,
    firstName: 'Sahil',
    lastName: 'Gupta',
    email: 'sahilgupta12@gmail.com',
    mobileNo: '8498234231',
    loanRequired: '₹15,00,000',
    applicantSource: 'meta_ads',
    targetIntake: 'Fall 26',
    countryOfStudy: 'USA',
    course: 'Masters',
    loanRM: 'Aniruddha Sawant',
    loanAdvisor: 'Ramesh Patil',
    applicationStatus: 'MQL India',
    lenderStatus: 'Sanctioned',
    reLoginCount: 2,
    city: 'Bangalore',
    admitStatus: 'Awaiting decision',
    programOfStudy: 'Engineering & Technology',
    followUpAt: '2025-08-20',
    createdDate: '2025-08-10',
    applicationId: 'LA003',
  },
  {
    id: 4,
    firstName: 'Roshan',
    lastName: 'Brar',
    email: 'roshanbrar34@gmail.com',
    mobileNo: '8898234567',
    loanRequired: '₹15,00,000',
    applicantSource: 'meta_ads',
    targetIntake: 'Fall 26',
    countryOfStudy: 'UK',
    course: 'PGDM',
    loanRM: 'Aniruddha Sawant',
    loanAdvisor: 'Ramesh Patil',
    applicationStatus: 'SQL Qualified',
    lenderStatus: 'Completed',
    reLoginCount: 2,
    city: 'Chennai',
    admitStatus: 'Received admit',
    programOfStudy: 'Arts',
    followUpAt: '2025-08-18',
    createdDate: '2025-08-10',
    applicationId: 'LA004',
  },
  {
    id: 5,
    firstName: 'Saniya',
    lastName: 'Goel',
    email: 'saniyagoel@gmail.com',
    mobileNo: '8498234567',
    loanRequired: '₹15,00,000',
    applicantSource: 'meta_ads',
    targetIntake: 'Fall 26',
    countryOfStudy: 'USA',
    course: 'MBA',
    loanRM: 'Aniruddha Sawant',
    loanAdvisor: 'Ramesh Patil',
    applicationStatus: 'SQL Not Qualified',
    lenderStatus: 'Sanctioned',
    reLoginCount: 2,
    city: 'Pune',
    admitStatus: 'Not applied yet',
    programOfStudy: 'Arts',
    followUpAt: '2025-08-16',
    createdDate: '2025-08-10',
    applicationId: 'LA005',
  },
  {
    id: 6,
    firstName: 'Karan',
    lastName: 'Patel',
    email: 'karanpatel34@gmail.com',
    mobileNo: '8898234567',
    loanRequired: '₹15,00,000',
    applicantSource: 'meta_ads',
    targetIntake: 'Fall 26',
    countryOfStudy: 'UK',
    course: 'Masters',
    loanRM: 'Aniruddha Sawant',
    loanAdvisor: 'Ramesh Patil',
    applicationStatus: 'New Lead',
    lenderStatus: 'Failed',
    reLoginCount: 2,
    city: 'Hyderabad',
    admitStatus: 'Waitlisted',
    programOfStudy: 'Engineering & Technology',
    followUpAt: '2025-08-15',
    createdDate: '2025-08-09',
    applicationId: 'LA006',
  },
  {
    id: 7,
    firstName: 'Shreya',
    lastName: 'Iyer',
    email: 'shreyaiyer45@gmail.com',
    mobileNo: '8098234567',
    loanRequired: '₹15,00,000',
    applicantSource: 'meta_ads',
    targetIntake: 'Fall 26',
    countryOfStudy: 'USA',
    course: 'PhD',
    loanRM: 'Aniruddha Sawant',
    loanAdvisor: 'Ramesh Patil',
    applicationStatus: 'New Lead',
    lenderStatus: 'Sanctioned',
    reLoginCount: 2,
    city: 'Kolkata',
    admitStatus: 'Awaiting decision',
    programOfStudy: 'Engineering & Technology',
    followUpAt: '2025-08-14',
    createdDate: '2025-08-05',
    applicationId: 'LA007',
  },
  {
    id: 8,
    firstName: 'Mayank',
    lastName: 'Patel',
    email: 'mayankpatel23@gmail.com',
    mobileNo: '8898234567',
    loanRequired: '₹15,00,000',
    applicantSource: 'meta_ads',
    targetIntake: 'Fall 26',
    countryOfStudy: 'UK',
    course: 'PhD',
    loanRM: 'Aniruddha Sawant',
    loanAdvisor: 'Ramesh Patil',
    applicationStatus: 'New Lead',
    lenderStatus: 'In Review',
    reLoginCount: 2,
    city: 'Ahmedabad',
    admitStatus: 'Received admit',
    programOfStudy: 'Engineering & Technology',
    followUpAt: '2025-08-12',
    createdDate: '2025-08-04',
    applicationId: 'LA008',
  },
];

// Status badge component matching Figma design
const StatusBadge = ({ status }: { status: string }) => {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-[#edf8eb] text-[#155c0e] border-[rgba(47,153,35,0.1)]';
      case 'Failed':
        return 'bg-[#ffeaf0] text-[#8f0027] border-[rgba(199,0,54,0.1)]';
      case 'Rejected':
        return 'bg-[#ffeaf0] text-[#8f0027] border-[rgba(199,0,54,0.1)]';
      case 'In Review':
        return 'bg-[#fff9e6] text-[#e8702e] border-[rgba(253,199,3,0.1)]';
      case 'Sanctioned':
        return 'bg-[#e6e6ef] text-[#1a2d81] border-[rgba(199,215,243,0.5)]';
      case 'Under Review':
        return 'bg-[#fff9e6] text-[#e8702e] border-[rgba(253,199,3,0.1)]';
      case 'Approved':
        return 'bg-[#edf8eb] text-[#155c0e] border-[rgba(47,153,35,0.1)]';
      case 'Disbursed':
        return 'bg-[#edf8eb] text-[#155c0e] border-[rgba(47,153,35,0.1)]';
      case 'Admitted':
        return 'bg-[#edf8eb] text-[#155c0e] border-[rgba(47,153,35,0.1)]';
      case 'Conditional':
        return 'bg-[#fff9e6] text-[#e8702e] border-[rgba(253,199,3,0.1)]';
      case 'Waitlisted':
        return 'bg-[#fff9e6] text-[#e8702e] border-[rgba(253,199,3,0.1)]';
      default:
        return 'bg-[#e6e6ef] text-[#1a2d81] border-[rgba(199,215,243,0.5)]';
    }
  };

  return (
    <div
      className={`${getStatusStyle(status)} border rounded-[16px] px-[10px] py-[2px] flex items-center justify-center`}
    >
      <span className='font-medium text-[12px] leading-[1.5]'>{status}</span>
    </div>
  );
};

// Pagination component with page size options
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
  totalItems,
  startIndex,
  endIndex,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  totalItems: number;
  startIndex: number;
  endIndex: number;
}) => {
  const pages = [];
  const maxVisiblePages = 5;

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <div className='text-sm text-gray-700'>
          Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} results
        </div>
        <div className='flex items-center gap-2'>
          <span className='text-sm text-gray-700'>Rows per page:</span>
          <Select
            value={pageSize.toString()}
            onValueChange={value => onPageSizeChange(Number(value))}
          >
            <SelectTrigger className='w-20 h-8'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='10'>10</SelectItem>
              <SelectItem value='20'>20</SelectItem>
              <SelectItem value='50'>50</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className='flex items-center gap-2'>
        <Button
          variant='outline'
          size='sm'
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className='h-8 w-8 p-0'
        >
          <ChevronLeft className='h-4 w-4' />
        </Button>

        {pages.map(page => (
          <Button
            key={page}
            variant={page === currentPage ? 'default' : 'outline'}
            size='sm'
            onClick={() => onPageChange(page)}
            className='h-8 w-8 p-0'
          >
            {page}
          </Button>
        ))}

        <Button
          variant='outline'
          size='sm'
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className='h-8 w-8 p-0'
        >
          <ChevronRight className='h-4 w-4' />
        </Button>
      </div>
    </div>
  );
};

export default function LoanApplicantListing() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [leadStageFilter, setLeadStageFilter] = useState('all');
  const [intakeFilter, setIntakeFilter] = useState('all');
  const [advisorFilter, setAdvisorFilter] = useState('all');
  const [selectedApplicants, setSelectedApplicants] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
    key: 'createdDate',
    direction: 'desc',
  });
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  // Action modal state
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [actionModalData, setActionModalData] = useState<{
    action: 'approve' | 'reject' | 'review';
    applicant: LoanApplicant;
  } | null>(null);

  // Sorting function
  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  // Filter and sort applicants
  const filteredApplicants = mockApplicants.filter(applicant => {
    const fullName = `${applicant.firstName} ${applicant.lastName}`.toLowerCase();
    const matchesSearch =
      fullName.includes(searchTerm.toLowerCase()) ||
      applicant.mobileNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' ||
      applicant.applicationStatus.toLowerCase() === statusFilter.toLowerCase();
    const matchesLeadStage =
      leadStageFilter === 'all' ||
      applicant.applicationStatus.toLowerCase() === leadStageFilter.toLowerCase();
    const matchesIntake =
      intakeFilter === 'all' || applicant.targetIntake.toLowerCase() === intakeFilter.toLowerCase();
    const matchesAdvisor =
      advisorFilter === 'all' ||
      applicant.loanAdvisor.toLowerCase() === advisorFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesLeadStage && matchesIntake && matchesAdvisor;
  });

  // Sort filtered applicants
  const sortedApplicants = [...filteredApplicants].sort((a, b) => {
    const aValue = a[sortConfig.key as keyof typeof a];
    const bValue = b[sortConfig.key as keyof typeof b];

    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  // Calculate pagination
  const totalPages = Math.ceil(sortedApplicants.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentApplicants = sortedApplicants.slice(startIndex, endIndex);

  // Handle select all checkbox
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedApplicants(currentApplicants.map(applicant => applicant.id));
    } else {
      setSelectedApplicants([]);
    }
  };

  // Handle individual checkbox
  const handleSelectApplicant = (applicantId: number, checked: boolean) => {
    if (checked) {
      setSelectedApplicants([...selectedApplicants, applicantId]);
    } else {
      setSelectedApplicants(selectedApplicants.filter(id => id !== applicantId));
    }
  };

  const isAllSelected =
    currentApplicants.length > 0 &&
    currentApplicants.every(applicant => selectedApplicants.includes(applicant.id));

  // Action handlers
  const handleActionClick = (action: 'approve' | 'reject' | 'review', applicant: LoanApplicant) => {
    setActionModalData({ action, applicant });
    setIsActionModalOpen(true);
  };

  const handleActionConfirm = (data: {
    action: string;
    comments: string;
    assignedTo?: string;
    priority?: string;
  }) => {
    if (actionModalData) {
      toast.success(
        `${data.action} action completed for ${actionModalData.applicant.firstName} ${actionModalData.applicant.lastName}`
      );
      // Here you would typically make an API call to update the application status
    }
    setIsActionModalOpen(false);
    setActionModalData(null);
  };

  const handleBulkAction = (action: string) => {
    toast.success(`Bulk ${action} completed for ${selectedApplicants.length} applications`);
    setSelectedApplicants([]);
    // Here you would typically make an API call to update multiple applications
  };

  const handleApplicantClick = (applicantId: number) => {
    navigate(`/loans/applicants/${applicantId}`);
  };

  // CSV Download functionality
  const handleCSVDownload = () => {
    const csvData = sortedApplicants.map(applicant => ({
      'Applicant Name': `${applicant.firstName} ${applicant.lastName}`,
      'Created Date': applicant.createdDate,
      'Mobile No.': applicant.mobileNo,
      'Email ID': applicant.email,
      'Loan Required': applicant.loanRequired,
      'Applicant Source': applicant.applicantSource,
      'Target Intake': applicant.targetIntake,
      'Country of Study': applicant.countryOfStudy,
      Course: applicant.course,
      'Loan RM': applicant.loanRM,
      'Loan Advisor': applicant.loanAdvisor,
      'Application Status': applicant.applicationStatus,
      'Lender Status': applicant.lenderStatus,
      'Re-login Count': applicant.reLoginCount,
      City: applicant.city,
      'Admit Status': applicant.admitStatus,
      'Program of Study': applicant.programOfStudy,
      'Follow up at': applicant.followUpAt,
    }));

    const csvContent = [
      Object.keys(csvData[0]).join(','),
      ...csvData.map(row =>
        Object.values(row)
          .map(value => `"${value}"`)
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `loan_applicants_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast.success(`Downloaded ${sortedApplicants.length} records`);
  };

  return (
    <div className='h-screen bg-[#f9faff] flex flex-col'>
      {/* Header */}
      <div className='flex justify-between items-center p-4 sm:p-6 pb-4 flex-shrink-0'>
        <h1 className='text-sm sm:text-base font-semibold text-gray-800 leading-6 truncate pr-2'>
          Loan applicants listing
        </h1>
        <div className='flex items-center gap-2 sm:gap-3 flex-shrink-0'>
          <Button
            variant='outline'
            className='flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-xs sm:text-sm'
            onClick={handleCSVDownload}
          >
            <Download className='h-3 w-3 sm:h-4 sm:w-4' />
            <span className='hidden sm:inline'>Download CSV</span>
            <span className='sm:hidden'>CSV</span>
          </Button>
          <Button
            variant='outline'
            className='flex items-center gap-1 sm:gap-2 h-8 sm:h-10 px-2 sm:px-4 py-2 text-xs sm:text-sm bg-white border-2 border-[#2f52eb] text-[#2f52eb] font-semibold hover:bg-[#f0f4ff]'
          >
            <Upload className='h-3 w-3 sm:h-4 sm:w-4' />
            <span className='hidden sm:inline'>Bulk upload</span>
            <span className='sm:hidden'>Upload</span>
          </Button>
          <Button className='flex items-center gap-1 sm:gap-2 h-8 sm:h-10 px-2 sm:px-4 py-2 bg-[#2f52eb] hover:bg-[#1e3a8a] text-white font-semibold text-xs sm:text-sm'>
            <Plus className='h-3 w-3 sm:h-4 sm:w-4' />
            <span className='hidden sm:inline'>Add applicant</span>
            <span className='sm:hidden'>Add</span>
          </Button>
        </div>
      </div>

      {/* Main Content Container */}
      <div className='flex-1 flex flex-col overflow-hidden'>
        <Card className='bg-white shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden'>
          <CardContent className='p-0 flex-1 flex flex-col overflow-hidden'>
            {/* Filters */}
            <div className='p-4 sm:p-6 border-b border-gray-200'>
              <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4'>
                {/* Left side - Search and Filters */}
                <div className='flex items-end gap-4 flex-1'>
                  {/* Search Bar */}
                  <div className='w-full sm:w-[280px] min-w-[200px]'>
                    <div className='relative'>
                      <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400' />
                      <Input
                        placeholder='Search'
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className='pl-10 h-9 sm:h-10 border-[#edeef0] border rounded-md shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)] focus:border-[#2f52eb] focus:ring-1 focus:ring-[#2f52eb] text-sm'
                      />
                    </div>
                  </div>

                  {/* Lead Stage Filter */}
                  <div className='w-full sm:w-[169px] min-w-[140px]'>
                    <Select value={leadStageFilter} onValueChange={setLeadStageFilter}>
                      <SelectTrigger className='h-9 sm:h-10 border-[#edeef0] border rounded-md shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)] focus:border-[#2f52eb] focus:ring-1 focus:ring-[#2f52eb]'>
                        <SelectValue placeholder='All Lead Stages' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Lead Stages</SelectItem>
                        <SelectItem value='in review'>In Review</SelectItem>
                        <SelectItem value='sanctioned'>Sanctioned</SelectItem>
                        <SelectItem value='completed'>Completed</SelectItem>
                        <SelectItem value='failed'>Failed</SelectItem>
                        <SelectItem value='rejected'>Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Intake Filter */}
                  <div className='w-full sm:w-[138px] min-w-[120px]'>
                    <Select value={intakeFilter} onValueChange={setIntakeFilter}>
                      <SelectTrigger className='h-9 sm:h-10 border-[#edeef0] border rounded-md shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)] focus:border-[#2f52eb] focus:ring-1 focus:ring-[#2f52eb]'>
                        <SelectValue placeholder='All Intakes' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Intakes</SelectItem>
                        <SelectItem value='fall 2025'>Fall 2025</SelectItem>
                        <SelectItem value='spring 2025'>Spring 2025</SelectItem>
                        <SelectItem value='summer 2025'>Summer 2025</SelectItem>
                        <SelectItem value='winter 2025'>Winter 2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Advisor Filter */}
                  <div className='w-full sm:w-[169px] min-w-[140px]'>
                    <Select value={advisorFilter} onValueChange={setAdvisorFilter}>
                      <SelectTrigger className='h-9 sm:h-10 border-[#edeef0] border rounded-md shadow-[0px_1px_0.5px_0.05px_rgba(29,41,61,0.02)] focus:border-[#2f52eb] focus:ring-1 focus:ring-[#2f52eb]'>
                        <SelectValue placeholder='All Advisors' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Advisors</SelectItem>
                        <SelectItem value='sarah wilson'>Sarah Wilson</SelectItem>
                        <SelectItem value='mike johnson'>Mike Johnson</SelectItem>
                        <SelectItem value='emily davis'>Emily Davis</SelectItem>
                        <SelectItem value='david wilson'>David Wilson</SelectItem>
                        <SelectItem value='lisa anderson'>Lisa Anderson</SelectItem>
                        <SelectItem value='tom brown'>Tom Brown</SelectItem>
                        <SelectItem value='anna taylor'>Anna Taylor</SelectItem>
                        <SelectItem value='chris martinez'>Chris Martinez</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Right side - More Filters and Download */}
                <div className='flex items-center gap-2 sm:gap-3 flex-shrink-0'>
                  <Button
                    variant='outline'
                    onClick={() => setShowMoreFilters(!showMoreFilters)}
                    className='flex items-center gap-1 sm:gap-1.5 h-7 sm:h-8 px-2 sm:px-3 py-1 sm:py-1.5 bg-white border border-gray-200 text-[#2f52eb] font-semibold text-xs hover:bg-gray-50'
                  >
                    <Filter className='h-3 w-3 sm:h-4 sm:w-4' />
                    <span className='hidden sm:inline'>More filters</span>
                    <span className='sm:hidden'>Filters</span>
                  </Button>
                  <Button
                    variant='outline'
                    onClick={handleCSVDownload}
                    className='flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 p-1 bg-[#edeef0] hover:bg-gray-200 border-0'
                  >
                    <Download className='h-3 w-3 sm:h-5 sm:w-5' />
                  </Button>
                </div>
              </div>

              {/* More Filters Section */}
              {showMoreFilters && (
                <div className='mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-lg'>
                  <div>
                    <label className='block text-xs sm:text-sm font-medium text-gray-700 mb-1'>
                      Lead Stage
                    </label>
                    <Select value={leadStageFilter} onValueChange={setLeadStageFilter}>
                      <SelectTrigger className='h-9 sm:h-10 text-sm'>
                        <SelectValue placeholder='All Lead Stages' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Lead Stages</SelectItem>
                        <SelectItem value='in review'>In Review</SelectItem>
                        <SelectItem value='sanctioned'>Sanctioned</SelectItem>
                        <SelectItem value='completed'>Completed</SelectItem>
                        <SelectItem value='failed'>Failed</SelectItem>
                        <SelectItem value='rejected'>Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className='block text-xs sm:text-sm font-medium text-gray-700 mb-1'>
                      Intake
                    </label>
                    <Select value={intakeFilter} onValueChange={setIntakeFilter}>
                      <SelectTrigger className='h-9 sm:h-10 text-sm'>
                        <SelectValue placeholder='All Intakes' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Intakes</SelectItem>
                        <SelectItem value='fall 2025'>Fall 2025</SelectItem>
                        <SelectItem value='spring 2025'>Spring 2025</SelectItem>
                        <SelectItem value='summer 2025'>Summer 2025</SelectItem>
                        <SelectItem value='winter 2025'>Winter 2025</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className='block text-xs sm:text-sm font-medium text-gray-700 mb-1'>
                      Advisor
                    </label>
                    <Select value={advisorFilter} onValueChange={setAdvisorFilter}>
                      <SelectTrigger className='h-9 sm:h-10 text-sm'>
                        <SelectValue placeholder='All Advisors' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Advisors</SelectItem>
                        <SelectItem value='sarah wilson'>Sarah Wilson</SelectItem>
                        <SelectItem value='mike johnson'>Mike Johnson</SelectItem>
                        <SelectItem value='emily davis'>Emily Davis</SelectItem>
                        <SelectItem value='david wilson'>David Wilson</SelectItem>
                        <SelectItem value='lisa anderson'>Lisa Anderson</SelectItem>
                        <SelectItem value='tom brown'>Tom Brown</SelectItem>
                        <SelectItem value='anna taylor'>Anna Taylor</SelectItem>
                        <SelectItem value='chris martinez'>Chris Martinez</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* More Filters Section */}
              {showMoreFilters && (
                <div className='mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-lg'>
                  <div>
                    <label className='block text-xs sm:text-sm font-medium text-gray-700 mb-1'>
                      Application Status
                    </label>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className='h-9 sm:h-10 text-sm'>
                        <SelectValue placeholder='All Status' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Status</SelectItem>
                        <SelectItem value='in review'>In Review</SelectItem>
                        <SelectItem value='sanctioned'>Sanctioned</SelectItem>
                        <SelectItem value='completed'>Completed</SelectItem>
                        <SelectItem value='failed'>Failed</SelectItem>
                        <SelectItem value='rejected'>Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className='block text-xs sm:text-sm font-medium text-gray-700 mb-1'>
                      Country of Study
                    </label>
                    <Select>
                      <SelectTrigger className='h-9 sm:h-10 text-sm'>
                        <SelectValue placeholder='All Countries' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Countries</SelectItem>
                        <SelectItem value='usa'>USA</SelectItem>
                        <SelectItem value='canada'>Canada</SelectItem>
                        <SelectItem value='uk'>UK</SelectItem>
                        <SelectItem value='australia'>Australia</SelectItem>
                        <SelectItem value='germany'>Germany</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className='block text-xs sm:text-sm font-medium text-gray-700 mb-1'>
                      Course
                    </label>
                    <Select>
                      <SelectTrigger className='h-9 sm:h-10 text-sm'>
                        <SelectValue placeholder='All Courses' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='all'>All Courses</SelectItem>
                        <SelectItem value='mba'>MBA</SelectItem>
                        <SelectItem value='ms computer science'>MS Computer Science</SelectItem>
                        <SelectItem value='bachelors'>Bachelors</SelectItem>
                        <SelectItem value='phd'>PhD</SelectItem>
                        <SelectItem value='masters'>Masters</SelectItem>
                        <SelectItem value='ms data science'>MS Data Science</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>

            {/* Bulk Actions */}
            {selectedApplicants.length > 0 && (
              <BulkActions
                selectedCount={selectedApplicants.length}
                onBulkAction={handleBulkAction}
              />
            )}

            {/* Table Container - Fixed height with vertical scroll */}
            <div className='flex-1 overflow-hidden'>
              <div className='h-full overflow-auto'>
                <div className='min-h-full'>
                  <table
                    className='min-w-full border border-gray-200 rounded-[8px]'
                    style={{ width: 'max-content', minWidth: '100%' }}
                  >
                    <thead className='bg-[#f3f6f9]'>
                      <tr>
                        <th className='w-12 px-5 py-3 text-left border-b border-gray-200 sticky left-0 bg-[#f3f6f9] z-10'>
                          <Checkbox
                            checked={isAllSelected}
                            onCheckedChange={handleSelectAll}
                            className='w-4 h-4'
                          />
                        </th>
                        <th className='w-40 px-5 py-3 text-left border-b border-gray-200 sticky left-12 bg-[#f3f6f9] z-10'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Applicant name
                            </span>
                          </div>
                        </th>
                        <th className='w-32 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>Created date</span>
                          </div>
                        </th>
                        <th className='w-32 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>Mobile no</span>
                            <button onClick={() => handleSort('mobileNo')} className='ml-1'>
                              {sortConfig.key === 'mobileNo' ? (
                                sortConfig.direction === 'asc' ? (
                                  <ChevronUp className='h-3.5 w-3.5' />
                                ) : (
                                  <ChevronDown className='h-3.5 w-3.5' />
                                )
                              ) : (
                                <ChevronUp className='h-3.5 w-3.5 text-gray-300' />
                              )}
                            </button>
                          </div>
                        </th>
                        <th className='w-48 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>Email</span>
                            <button onClick={() => handleSort('email')} className='ml-1'>
                              {sortConfig.key === 'email' ? (
                                sortConfig.direction === 'asc' ? (
                                  <ChevronUp className='h-3.5 w-3.5' />
                                ) : (
                                  <ChevronDown className='h-3.5 w-3.5' />
                                )
                              ) : (
                                <ChevronUp className='h-3.5 w-3.5 text-gray-300' />
                              )}
                            </button>
                          </div>
                        </th>
                        <th className='w-32 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Loan required
                            </span>
                          </div>
                        </th>
                        <th className='w-48 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Applicant source
                            </span>
                          </div>
                        </th>
                        <th className='w-32 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Target intake
                            </span>
                          </div>
                        </th>
                        <th className='w-32 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Country of study
                            </span>
                          </div>
                        </th>
                        <th className='w-32 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>Course</span>
                          </div>
                        </th>
                        <th className='w-40 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>Loan RM</span>
                          </div>
                        </th>
                        <th className='w-40 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>Loan Advisor</span>
                          </div>
                        </th>
                        <th className='w-40 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Application status
                            </span>
                          </div>
                        </th>
                        <th className='w-32 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Lender status
                            </span>
                          </div>
                        </th>
                        <th className='w-24 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Relogin count
                            </span>
                          </div>
                        </th>
                        <th className='w-40 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>Admit status</span>
                          </div>
                        </th>
                        <th className='w-40 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>
                              Program of study
                            </span>
                          </div>
                        </th>
                        <th className='w-32 px-5 py-3 text-left border-b border-gray-200'>
                          <div className='flex items-center gap-1'>
                            <span className='text-sm font-medium text-[#353740]'>Follow up at</span>
                          </div>
                        </th>
                        <th className='w-24 px-5 py-3 text-left text-sm font-medium text-[#353740] border-b border-gray-200'>
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className='bg-white'>
                      {currentApplicants.map((applicant, index) => (
                        <tr
                          key={applicant.id}
                          className={`cursor-pointer border-b border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100`}
                          onClick={() => handleApplicantClick(applicant.id)}
                        >
                          <td
                            className='w-12 px-5 py-4 whitespace-nowrap sticky left-0 bg-white z-10'
                            onClick={e => e.stopPropagation()}
                          >
                            <Checkbox
                              checked={selectedApplicants.includes(applicant.id)}
                              onCheckedChange={checked =>
                                handleSelectApplicant(applicant.id, checked as boolean)
                              }
                              className='w-4 h-4'
                            />
                          </td>
                          <td className='w-40 px-5 py-4 whitespace-nowrap sticky left-12 bg-white z-10'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.firstName} {applicant.lastName}
                            </div>
                          </td>
                          <td className='w-32 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {new Date(applicant.createdDate).toLocaleDateString()}
                            </div>
                          </td>
                          <td className='w-32 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.mobileNo}
                            </div>
                          </td>
                          <td className='w-48 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.email}
                            </div>
                          </td>
                          <td className='w-32 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.loanRequired}
                            </div>
                          </td>
                          <td className='w-48 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84] leading-[1.5]'>
                              <div className='mb-0'>{applicant.applicantSource}</div>
                              <div className='text-xs text-[#7c7e84]'>
                                Rl_Loans_USA_Uni_02/10/24
                              </div>
                            </div>
                          </td>
                          <td className='w-32 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.targetIntake}
                            </div>
                          </td>
                          <td className='w-32 px-5 py-4 whitespace-nowrap'>
                            <div className='flex items-center'>
                              <div className='bg-gray-100 px-2 py-1 rounded text-xs font-medium text-[#7c7e84]'>
                                {applicant.countryOfStudy}
                              </div>
                            </div>
                          </td>
                          <td className='w-32 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.course}
                            </div>
                          </td>
                          <td className='w-40 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-normal text-[#353740]'>
                              {applicant.loanRM}
                            </div>
                          </td>
                          <td className='w-40 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-normal text-[#353740]'>
                              {applicant.loanAdvisor}
                            </div>
                          </td>
                          <td className='w-40 px-5 py-4 whitespace-nowrap'>
                            <div className='bg-[#eaeefd] flex items-center gap-1 px-2 py-1 rounded'>
                              <div className='w-4 h-4 bg-[#353740] rounded-full flex items-center justify-center'>
                                <div className='w-2 h-2 bg-white rounded-full'></div>
                              </div>
                              <span className='text-xs font-medium text-[#353740]'>
                                {applicant.applicationStatus}
                              </span>
                            </div>
                          </td>
                          <td className='w-32 px-5 py-4 whitespace-nowrap'>
                            <StatusBadge status={applicant.lenderStatus} />
                          </td>
                          <td className='w-24 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.reLoginCount}
                            </div>
                          </td>
                          <td className='w-40 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.admitStatus}
                            </div>
                          </td>
                          <td className='w-40 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84]'>
                              {applicant.programOfStudy}
                            </div>
                          </td>
                          <td className='w-32 px-5 py-4 whitespace-nowrap'>
                            <div className='text-sm font-medium text-[#7c7e84] leading-[1.5]'>
                              {applicant.followUpAt === '-' ? (
                                <div>-</div>
                              ) : (
                                <>
                                  <div>{new Date(applicant.followUpAt).toLocaleDateString()}</div>
                                  <div className='text-xs'>04:26 PM</div>
                                </>
                              )}
                            </div>
                          </td>
                          <td
                            className='w-24 px-5 py-4 whitespace-nowrap'
                            onClick={e => e.stopPropagation()}
                          >
                            <div className='flex items-center gap-1'>
                              <Button
                                variant='ghost'
                                size='sm'
                                onClick={() => handleActionClick('approve', applicant)}
                                className='h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50'
                                title='Approve'
                              >
                                <CheckCircle className='h-4 w-4' />
                              </Button>
                              <Button
                                variant='ghost'
                                size='sm'
                                onClick={() => handleActionClick('reject', applicant)}
                                className='h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50'
                                title='Reject'
                              >
                                <XCircle className='h-4 w-4' />
                              </Button>
                              <Button
                                variant='ghost'
                                size='sm'
                                onClick={() => handleActionClick('review', applicant)}
                                className='h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50'
                                title='Assign for Review'
                              >
                                <AlertCircle className='h-4 w-4' />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Pagination - Fixed at bottom */}
            <div className='px-6 py-4 border-t border-gray-200 flex-shrink-0'>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                pageSize={pageSize}
                onPageSizeChange={setPageSize}
                totalItems={sortedApplicants.length}
                startIndex={startIndex}
                endIndex={endIndex}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Modal */}
      {actionModalData && (
        <ActionModal
          isOpen={isActionModalOpen}
          onClose={() => {
            setIsActionModalOpen(false);
            setActionModalData(null);
          }}
          action={actionModalData.action}
          applicantName={`${actionModalData.applicant.firstName} ${actionModalData.applicant.lastName}`}
          applicationId={actionModalData.applicant.applicationId}
          onConfirm={handleActionConfirm}
        />
      )}
    </div>
  );
}
