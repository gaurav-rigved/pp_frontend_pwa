import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar, Eye, Users, LogIn, DollarSign, Building, ChevronDown } from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Legend,
} from 'recharts';
import { useState } from 'react';
import CampaignPerformanceAnalysis from '../campaigns/CampaignPerformanceAnalysis';
import LeadsGeneratedHeader from '@/components/ui/leads-generated-header';

// Reusable DonutChart Component
interface DonutChartProps {
  title: string;
  data: Array<{
    label: string;
    percentage: number;
    color: string;
  }>;
}

function DonutChart({ title, data }: DonutChartProps) {
  return (
    <div className='bg-white rounded-lg p-4 shadow-sm border border-gray-100'>
      <h3 className='text-base font-semibold text-gray-800 leading-6 mb-4'>{title}</h3>
      <div className='flex gap-4 h-[228px] items-center justify-center px-5 py-2.5'>
        <div className='relative'>
          {/* Donut Chart - SVG implementation */}
          <div className='relative w-[208px] h-[208px]'>
            <svg width='208' height='208' viewBox='0 0 208 208' className='overflow-visible'>
              {/* Outer radius: 104, Inner radius: 52 */}
              {/* Calculate angles for each segment */}
              {data.map((item, index) => {
                const startAngle = (index * 360) / data.length;
                const endAngle = ((index + 1) * 360) / data.length;
                const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

                // Convert angles to radians
                const startAngleRad = (startAngle * Math.PI) / 180;
                const endAngleRad = (endAngle * Math.PI) / 180;

                // Calculate coordinates
                const x1 = 104 + 104 * Math.cos(startAngleRad);
                const y1 = 104 + 104 * Math.sin(startAngleRad);
                const x2 = 104 + 104 * Math.cos(endAngleRad);
                const y2 = 104 + 104 * Math.sin(endAngleRad);

                const x3 = 104 + 52 * Math.cos(endAngleRad);
                const y3 = 104 + 52 * Math.sin(endAngleRad);
                const x4 = 104 + 52 * Math.cos(startAngleRad);
                const y4 = 104 + 52 * Math.sin(startAngleRad);

                const pathData = `M 104 104 L ${x1} ${y1} A 104 104 0 ${largeArcFlag} 1 ${x2} ${y2} L ${x3} ${y3} A 52 52 0 ${largeArcFlag} 0 ${x4} ${y4} Z`;

                return <path key={index} d={pathData} fill={item.color} />;
              })}
            </svg>
            {/* Percentage labels positioned around the chart */}
            {data.map((item, index) => {
              const angle = (index * 360) / data.length + 180 / data.length;
              const angleRad = (angle * Math.PI) / 180;
              const labelX = 104 + 120 * Math.cos(angleRad);
              const labelY = 104 + 120 * Math.sin(angleRad);

              return (
                <div
                  key={index}
                  className='absolute bg-white flex items-center justify-center p-1 rounded shadow-sm'
                  style={{
                    left: `${labelX - 16}px`,
                    top: `${labelY - 13}px`,
                    width: '33px',
                    height: '27px',
                  }}
                >
                  <div className='text-xs font-medium text-gray-600'>{item.percentage}%</div>
                </div>
              );
            })}
          </div>
        </div>
        {/* Legend */}
        <div className='flex flex-col gap-3 items-start justify-center'>
          {data.map((item, index) => (
            <div key={index} className='flex items-center gap-2'>
              <div className='w-3.5 h-3.5 rounded' style={{ backgroundColor: item.color }} />
              <div className='flex gap-2 text-xs font-medium text-gray-500'>
                <span className='w-[74px]'>{item.label}:</span>
                <span>{item.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Mock data for the dashboard
const kpiData = [
  {
    title: 'Leads',
    value: '12,345',
    icon: Users,
    breakdown: { partners: '6,743', direct: '5,602' },
  },
  {
    title: 'Login',
    value: '11,943',
    icon: LogIn,
    breakdown: null,
  },
  {
    title: 'Sanctioned',
    value: '₹50.23 cr',
    icon: DollarSign,
    breakdown: null,
  },
  {
    title: 'Disbursement',
    value: '₹48.12 cr',
    icon: DollarSign,
    breakdown: null,
  },
  {
    title: 'Commission',
    value: '₹12.32 cr',
    icon: Building,
    breakdown: null,
  },
];

const mqlData = [
  { date: '2 Aug 25', value: -0.35, mql: -0.35 },
  { date: '3 Aug 25', value: -0.32, mql: -0.32 },
  { date: '4 Aug 25', value: -0.28, mql: -0.28 },
  { date: '5 Aug 25', value: -0.15, mql: -0.15 },
  { date: '6 Aug 25', value: -0.05, mql: -0.05 },
  { date: '7 Aug 25', value: 0.08, mql: 0.08 },
  { date: '8 Aug 25', value: 0.12, mql: 0.12 },
  { date: '9 Aug 25', value: 0.18, mql: 0.18 },
  { date: '10 Aug 25', value: 0.25, mql: 0.25 },
  { date: '11 Aug 25', value: 0.32, mql: 0.32 },
  { date: '12 Aug 25', value: 0.38, mql: 0.38 },
  { date: '13 Aug 25', value: 0.4, mql: 0.4 },
];

// Mock data for leads generated by day chart
const leadsGeneratedData = [
  { date: '20 May 2025', metaAdLeads: 8500, totalLeads: 1945310 },
  { date: '21 May 2025', metaAdLeads: 9200, totalLeads: 1954510 },
  { date: '22 May 2025', metaAdLeads: 8800, totalLeads: 1963310 },
  { date: '23 May 2025', metaAdLeads: 9500, totalLeads: 1972810 },
  { date: '24 May 2025', metaAdLeads: 9100, totalLeads: 1981910 },
  { date: '25 May 2025', metaAdLeads: 9800, totalLeads: 1991710 },
  { date: '26 May 2025', metaAdLeads: 9300, totalLeads: 2001010 },
  { date: '27 May 2025', metaAdLeads: 9600, totalLeads: 2010610 },
  { date: '28 May 2025', metaAdLeads: 9400, totalLeads: 2020010 },
  { date: '29 May 2025', metaAdLeads: 9700, totalLeads: 2029710 },
  { date: '30 May 2025', metaAdLeads: 9200, totalLeads: 2038910 },
  { date: '31 May 2025', metaAdLeads: 9900, totalLeads: 2048810 },
  { date: '1 Jun 2025', metaAdLeads: 9600, totalLeads: 2058410 },
  { date: '2 Jun 2025', metaAdLeads: 9300, totalLeads: 2067710 },
  { date: '3 Jun 2025', metaAdLeads: 9800, totalLeads: 2077510 },
  { date: '4 Jun 2025', metaAdLeads: 9500, totalLeads: 2087010 },
  { date: '5 Jun 2025', metaAdLeads: 9200, totalLeads: 2096210 },
  { date: '6 Jun 2025', metaAdLeads: 9700, totalLeads: 2105910 },
  { date: '7 Jun 2025', metaAdLeads: 9400, totalLeads: 2115310 },
  { date: '8 Jun 2025', metaAdLeads: 9600, totalLeads: 2124910 },
  { date: '9 Jun 2025', metaAdLeads: 9300, totalLeads: 2134210 },
  { date: '10 Jun 2025', metaAdLeads: 9800, totalLeads: 2144010 },
  { date: '11 Jun 2025', metaAdLeads: 9500, totalLeads: 2153510 },
  { date: '12 Jun 2025', metaAdLeads: 9200, totalLeads: 2162710 },
  { date: '13 Jun 2025', metaAdLeads: 9700, totalLeads: 2172410 },
  { date: '14 Jun 2025', metaAdLeads: 9400, totalLeads: 2181810 },
  { date: '15 Jun 2025', metaAdLeads: 9600, totalLeads: 2191410 },
  { date: '16 Jun 2025', metaAdLeads: 9300, totalLeads: 2200710 },
  { date: '17 Jun 2025', metaAdLeads: 9800, totalLeads: 2210510 },
  { date: '18 Jun 2025', metaAdLeads: 9500, totalLeads: 2220010 },
  { date: '19 Jun 2025', metaAdLeads: 9200, totalLeads: 2229210 },
  { date: '20 Jun 2025', metaAdLeads: 9700, totalLeads: 2238910 },
  { date: '21 Jun 2025', metaAdLeads: 9400, totalLeads: 2248310 },
  { date: '22 Jun 2025', metaAdLeads: 9600, totalLeads: 2257910 },
  { date: '23 Jun 2025', metaAdLeads: 9300, totalLeads: 2267210 },
  { date: '24 Jun 2025', metaAdLeads: 9800, totalLeads: 2277010 },
  { date: '25 Jun 2025', metaAdLeads: 9500, totalLeads: 2286510 },
  { date: '26 Jun 2025', metaAdLeads: 9200, totalLeads: 2295710 },
  { date: '27 Jun 2025', metaAdLeads: 9700, totalLeads: 2305410 },
  { date: '28 Jun 2025', metaAdLeads: 9400, totalLeads: 2314810 },
  { date: '29 Jun 2025', metaAdLeads: 9600, totalLeads: 2324410 },
  { date: '30 Jun 2025', metaAdLeads: 9300, totalLeads: 2333710 },
  { date: '1 Jul 2025', metaAdLeads: 9800, totalLeads: 2343510 },
  { date: '2 Jul 2025', metaAdLeads: 9500, totalLeads: 2353010 },
  { date: '3 Jul 2025', metaAdLeads: 9200, totalLeads: 2362210 },
  { date: '4 Jul 2025', metaAdLeads: 9700, totalLeads: 2371910 },
  { date: '5 Jul 2025', metaAdLeads: 9400, totalLeads: 2381310 },
  { date: '6 Jul 2025', metaAdLeads: 9600, totalLeads: 2390910 },
  { date: '7 Jul 2025', metaAdLeads: 9300, totalLeads: 2400210 },
  { date: '8 Jul 2025', metaAdLeads: 9800, totalLeads: 2410010 },
  { date: '9 Jul 2025', metaAdLeads: 9500, totalLeads: 2419510 },
  { date: '10 Jul 2025', metaAdLeads: 9200, totalLeads: 2428710 },
  { date: '11 Jul 2025', metaAdLeads: 9700, totalLeads: 2438410 },
  { date: '12 Jul 2025', metaAdLeads: 9400, totalLeads: 2447810 },
  { date: '13 Jul 2025', metaAdLeads: 9600, totalLeads: 2457410 },
  { date: '14 Jul 2025', metaAdLeads: 9300, totalLeads: 2466710 },
  { date: '15 Jul 2025', metaAdLeads: 9800, totalLeads: 2476510 },
  { date: '16 Jul 2025', metaAdLeads: 9500, totalLeads: 2486010 },
  { date: '17 Jul 2025', metaAdLeads: 9200, totalLeads: 2495210 },
  { date: '18 Jul 2025', metaAdLeads: 9700, totalLeads: 2504910 },
  { date: '19 Jul 2025', metaAdLeads: 9400, totalLeads: 2514310 },
  { date: '20 Jul 2025', metaAdLeads: 9600, totalLeads: 2523910 },
  { date: '21 Jul 2025', metaAdLeads: 9300, totalLeads: 2533210 },
  { date: '22 Jul 2025', metaAdLeads: 9800, totalLeads: 2543010 },
  { date: '23 Jul 2025', metaAdLeads: 9500, totalLeads: 2552510 },
  { date: '24 Jul 2025', metaAdLeads: 9200, totalLeads: 2561710 },
  { date: '25 Jul 2025', metaAdLeads: 9700, totalLeads: 2571410 },
  { date: '26 Jul 2025', metaAdLeads: 9400, totalLeads: 2580810 },
  { date: '27 Jul 2025', metaAdLeads: 9600, totalLeads: 2590410 },
  { date: '28 Jul 2025', metaAdLeads: 9300, totalLeads: 2599710 },
  { date: '29 Jul 2025', metaAdLeads: 9800, totalLeads: 2609510 },
  { date: '30 Jul 2025', metaAdLeads: 9500, totalLeads: 2619010 },
  { date: '31 Jul 2025', metaAdLeads: 9200, totalLeads: 2628210 },
  { date: '1 Aug 2025', metaAdLeads: 9700, totalLeads: 2637910 },
  { date: '2 Aug 2025', metaAdLeads: 9400, totalLeads: 2647310 },
  { date: '3 Aug 2025', metaAdLeads: 9600, totalLeads: 2656910 },
  { date: '4 Aug 2025', metaAdLeads: 9300, totalLeads: 2666210 },
  { date: '5 Aug 2025', metaAdLeads: 9800, totalLeads: 2676010 },
  { date: '6 Aug 2025', metaAdLeads: 9500, totalLeads: 2685510 },
  { date: '7 Aug 2025', metaAdLeads: 9200, totalLeads: 2694710 },
  { date: '8 Aug 2025', metaAdLeads: 9700, totalLeads: 2704410 },
  { date: '9 Aug 2025', metaAdLeads: 9400, totalLeads: 2713810 },
  { date: '10 Aug 2025', metaAdLeads: 9600, totalLeads: 2723410 },
  { date: '11 Aug 2025', metaAdLeads: 9300, totalLeads: 2732710 },
  { date: '12 Aug 2025', metaAdLeads: 9800, totalLeads: 2742510 },
  { date: '13 Aug 2025', metaAdLeads: 9500, totalLeads: 2752010 },
  { date: '14 Aug 2025', metaAdLeads: 9200, totalLeads: 2761210 },
  { date: '15 Aug 2025', metaAdLeads: 9700, totalLeads: 2770910 },
  { date: '16 Aug 2025', metaAdLeads: 9400, totalLeads: 2780310 },
  { date: '17 Aug 2025', metaAdLeads: 9600, totalLeads: 2789910 },
  { date: '18 Aug 2025', metaAdLeads: 9300, totalLeads: 2799210 },
  { date: '19 Aug 2025', metaAdLeads: 9800, totalLeads: 2809010 },
  { date: '20 Aug 2025', metaAdLeads: 9500, totalLeads: 2818510 },
  { date: '21 Aug 2025', metaAdLeads: 9200, totalLeads: 2827710 },
  { date: '22 Aug 2025', metaAdLeads: 9700, totalLeads: 2837410 },
  { date: '23 Aug 2025', metaAdLeads: 9400, totalLeads: 2846810 },
  { date: '24 Aug 2025', metaAdLeads: 9600, totalLeads: 2856410 },
  { date: '25 Aug 2025', metaAdLeads: 9300, totalLeads: 2865710 },
  { date: '26 Aug 2025', metaAdLeads: 9800, totalLeads: 2875510 },
  { date: '27 Aug 2025', metaAdLeads: 9500, totalLeads: 2885010 },
  { date: '28 Aug 2025', metaAdLeads: 9200, totalLeads: 2894210 },
  { date: '29 Aug 2025', metaAdLeads: 9700, totalLeads: 2903910 },
  { date: '30 Aug 2025', metaAdLeads: 9400, totalLeads: 2913310 },
  { date: '31 Aug 2025', metaAdLeads: 9600, totalLeads: 2922910 },
  { date: '1 Sep 2025', metaAdLeads: 9300, totalLeads: 2932210 },
  { date: '2 Sep 2025', metaAdLeads: 9800, totalLeads: 2942010 },
  { date: '3 Sep 2025', metaAdLeads: 9500, totalLeads: 2951510 },
  { date: '4 Sep 2025', metaAdLeads: 9200, totalLeads: 2960710 },
  { date: '5 Sep 2025', metaAdLeads: 9700, totalLeads: 2970410 },
  { date: '6 Sep 2025', metaAdLeads: 9400, totalLeads: 2979810 },
  { date: '7 Sep 2025', metaAdLeads: 9600, totalLeads: 2989410 },
  { date: '8 Sep 2025', metaAdLeads: 9300, totalLeads: 2998710 },
  { date: '9 Sep 2025', metaAdLeads: 9800, totalLeads: 3008510 },
  { date: '10 Sep 2025', metaAdLeads: 9500, totalLeads: 3018010 },
  { date: '11 Sep 2025', metaAdLeads: 9200, totalLeads: 3027210 },
];

// TypeScript interfaces for the charts
interface SourceData {
  source: string;
  value: number;
  percent: number;
}

interface AssigneeData {
  assignee: string;
  value: number;
  percent: number;
}

// Mock data for the charts
const leadsBySourceData: SourceData[] = [
  { source: 'Meta_ads', value: 275, percent: 55 },
  { source: 'Direct website', value: 425, percent: 85 },
  { source: 'Google ad words', value: 100, percent: 20 },
  { source: 'Organic', value: 200, percent: 40 },
  { source: 'Others', value: 375, percent: 75 },
];

const leadsByAssigneesData: AssigneeData[] = [
  { assignee: 'Mahalaxmi', value: 275, percent: 55 },
  { assignee: 'EFL10002', value: 485, percent: 97 },
  { assignee: 'Rabiya ansari', value: 100, percent: 20 },
  { assignee: 'Sanjeev singh', value: 235, percent: 47 },
  { assignee: 'Others', value: 425, percent: 85 },
];

// Mock data for donut charts
const donutChartsData = {
  country: {
    title: 'Leads by country of study',
    data: [
      { label: 'India', percentage: 25, color: '#9faff6' },
      { label: 'USA', percentage: 25, color: '#5975ef' },
      { label: 'UK', percentage: 25, color: '#213aa7' },
      { label: 'Others', percentage: 25, color: '#1a2d81' },
    ],
  },
  program: {
    title: 'Leads by program of study',
    data: [
      { label: 'Program 1', percentage: 10, color: '#9faff6' },
      { label: 'Program 2', percentage: 10, color: '#5975ef' },
      { label: 'Program 3', percentage: 40, color: '#213aa7' },
      { label: 'Program 4', percentage: 40, color: '#1a2d81' },
    ],
  },
  course: {
    title: 'Leads by course of study',
    data: [
      { label: "Master's (STEM field)", percentage: 30, color: '#9faff6' },
      { label: 'Bachelors', percentage: 20, color: '#5975ef' },
      { label: 'Bachelors (Non-STEM field)', percentage: 30, color: '#213aa7' },
      { label: "Master's (Non-STEM field)", percentage: 20, color: '#1a2d81' },
    ],
  },
  applicationStatus: {
    title: 'Leads by application of status',
    data: [
      { label: 'None', percentage: 30, color: '#9faff6' },
      { label: 'Not interested', percentage: 20, color: '#5975ef' },
      { label: 'Not applicable', percentage: 30, color: '#213aa7' },
      { label: 'Not fundable', percentage: 20, color: '#1a2d81' },
    ],
  },
};

export default function LoanDashboard() {
  const [selectedSource, setSelectedSource] = useState('all');
  const [dateRangeValue, setDateRangeValue] = useState('');
  const [sourceValue, setSourceValue] = useState('');
  const [campaignValue, setCampaignValue] = useState('');

  return (
    <div className='min-h-screen bg-[#f9faff]'>
      {/* Header */}
      <div className='bg-white border-b border-gray-200 px-6 py-4'>
        <div className='flex justify-between items-center'>
          <div>
            <h1 className='text-base font-semibold text-gray-800 leading-6'>Loan dashboard</h1>
          </div>
          <div className='flex items-center gap-3'>
            <div className='bg-white border border-gray-200 rounded-md px-3 py-2.5 h-[41px] flex items-center gap-2 shadow-sm'>
              <Calendar className='h-4 w-4 text-gray-500' />
              <span className='text-sm text-gray-700 font-normal'>10/08/2025 - 17/08/2025</span>
            </div>
            <div className='bg-gray-200 rounded-md p-1 h-[41px] w-[41px] flex items-center justify-center'>
              <Eye className='h-5 w-5 text-gray-600' />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className='p-6 space-y-6'>
        {/* KPI Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6'>
          {kpiData.map((kpi, index) => (
            <Card
              key={index}
              className='bg-white rounded-lg shadow-sm border-0 hover:shadow-md transition-shadow'
            >
              <CardContent className='p-3'>
                <div className='flex flex-col gap-4'>
                  {/* Main KPI Section */}
                  <div className='flex items-start justify-between'>
                    <div className='flex flex-col'>
                      <p className='text-sm font-normal text-gray-500 leading-5'>{kpi.title}</p>
                      <p className='text-xl font-semibold text-gray-800 leading-6'>{kpi.value}</p>
                    </div>
                    <div className='bg-[#e9fbf6] rounded-full p-2 w-9 h-9 flex items-center justify-center'>
                      <kpi.icon className='h-5 w-5 text-gray-600' />
                    </div>
                  </div>

                  {/* Breakdown Section */}
                  {kpi.breakdown && (
                    <div className='flex flex-col gap-2'>
                      <div className='flex items-center justify-between pb-1 border-b border-gray-200'>
                        <span className='text-xs font-normal text-gray-500'>Partners</span>
                        <span className='text-sm font-semibold text-gray-600 text-right'>
                          {kpi.breakdown.partners}
                        </span>
                      </div>
                      <div className='flex items-center justify-between'>
                        <span className='text-xs font-normal text-gray-500'>Direct</span>
                        <span className='text-sm font-semibold text-gray-600 text-right'>
                          {kpi.breakdown.direct}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* MQL Chart */}
        <Card className='bg-white shadow-sm border border-gray-100'>
          <CardHeader className='pb-4'>
            <div className='flex justify-between items-center'>
              <div>
                <CardTitle className='text-base font-semibold text-gray-800 leading-6'>
                  MQL
                </CardTitle>
              </div>
              <div className='flex gap-2'>
                <Select>
                  <SelectTrigger className='w-[202px] h-[41px] border border-gray-200 rounded-md bg-white px-3 py-2.5'>
                    <SelectValue placeholder='Select date range' />
                    <Calendar className='h-4 w-4 text-gray-500' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='7d'>Last 7 days</SelectItem>
                    <SelectItem value='30d'>Last 30 days</SelectItem>
                    <SelectItem value='90d'>Last 90 days</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className='w-[260px] h-[41px] border border-gray-200 rounded-md bg-white px-3 py-2.5'>
                    <SelectValue placeholder='Select source' />
                    <ChevronDown className='h-4 w-4 text-gray-500' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='all'>All Sources</SelectItem>
                    <SelectItem value='partners'>Partners</SelectItem>
                    <SelectItem value='direct'>Direct</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className='pt-0'>
            <div className='h-80 bg-gray-50 rounded-lg p-4'>
              <ResponsiveContainer width='100%' height='100%'>
                <AreaChart data={mqlData}>
                  <defs>
                    <linearGradient id='mqlGradient' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#2F52EB' stopOpacity={0.8} />
                      <stop offset='95%' stopColor='#2F52EB' stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray='3 3' stroke='#e5e7eb' />
                  <XAxis
                    dataKey='date'
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 14, fill: '#6b7280', fontWeight: '500' }}
                  />
                  <YAxis
                    domain={[-0.4, 0.4]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 14, fill: '#6b7280', fontWeight: '500' }}
                    tickFormatter={value => value.toFixed(1)}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '12px',
                      boxShadow:
                        '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                      padding: '12px',
                    }}
                    labelStyle={{ color: '#374151', fontWeight: '600', fontSize: '14px' }}
                    formatter={(value: number) => [value.toFixed(2), 'MQL']}
                  />
                  <Area
                    type='monotone'
                    dataKey='mql'
                    stroke='#2F52EB'
                    strokeWidth={3}
                    fill='url(#mqlGradient)'
                    dot={{ fill: '#2F52EB', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 8, stroke: '#2F52EB', strokeWidth: 3, fill: 'white' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Lead Stage Funnel */}
        <Card className='bg-white shadow-sm border border-gray-100'>
          <CardHeader className='pb-4'>
            <div className='flex justify-between items-center'>
              <CardTitle className='text-base font-semibold text-gray-800 leading-6'>
                Lead stage funnel
              </CardTitle>
              <Select value={selectedSource} onValueChange={setSelectedSource}>
                <SelectTrigger className='w-[260px] h-[41px] border border-gray-200 rounded-md bg-white px-3 py-2.5'>
                  <SelectValue placeholder='Select source' />
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='all'>All Sources</SelectItem>
                  <SelectItem value='source-a'>Source A</SelectItem>
                  <SelectItem value='source-b'>Source B</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className='pt-0'>
            <div className='relative w-full h-[192px]'>
              {/* Stage Labels - Exact positioning from Figma */}
              <div
                className='absolute text-[10px] font-medium text-[#7c7e84] top-[15.5px] translate-y-[-50%]'
                style={{ left: '52px' }}
              >
                New lead
              </div>
              <div
                className='absolute text-[10px] font-medium text-[#7c7e84] top-[15.5px] translate-y-[-50%]'
                style={{ left: '178px' }}
              >
                MQL abroad
              </div>
              <div
                className='absolute text-[10px] font-medium text-[#7c7e84] top-[15.5px] translate-y-[-50%]'
                style={{ left: '318px' }}
              >
                SQL qualified
              </div>
              <div
                className='absolute text-[10px] font-medium text-[#7c7e84] top-[15.5px] translate-y-[-50%] w-[63px]'
                style={{ left: '451px' }}
              >
                Doc upload
              </div>
              <div
                className='absolute text-[10px] font-medium text-[#7c7e84] top-[15.5px] translate-y-[-50%] w-[31px]'
                style={{ left: '603px' }}
              >
                Login
              </div>
              <div
                className='absolute text-[10px] font-medium text-[#7c7e84] top-[15.5px] translate-y-[-50%] w-[50px]'
                style={{ left: '730px' }}
              >
                Sanction
              </div>
              <div
                className='absolute text-[10px] font-medium text-[#7c7e84] top-[15.5px] translate-y-[-50%] w-[41px]'
                style={{ left: '870px' }}
              >
                PF Paid
              </div>
              <div
                className='absolute text-[10px] font-medium text-[#7c7e84] top-[15.5px] translate-y-[-50%] w-[43px]'
                style={{ left: '1001px' }}
              >
                Disburse
              </div>

              {/* Funnel Segments - Exact positioning and dimensions from Figma */}
              {/* New lead segment */}
              <div className='absolute h-[135px] w-[133px]' style={{ left: '6px', top: '25px' }}>
                <div
                  className='w-full h-full bg-gradient-to-b from-[#9faff6] to-[#748bf2]'
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0 100%)',
                    borderRadius: '8px',
                  }}
                ></div>
              </div>

              {/* MQL abroad segment */}
              <div className='absolute h-[75px] w-[135px]' style={{ left: '141px', top: '55px' }}>
                <div
                  className='w-full h-full bg-gradient-to-b from-[#9faff6] to-[#748bf2]'
                  style={{
                    clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)',
                    borderRadius: '8px',
                  }}
                ></div>
              </div>

              {/* SQL qualified segment */}
              <div className='absolute h-[55px] w-[151px]' style={{ left: '279px', top: '65px' }}>
                <div
                  className='w-full h-full bg-gradient-to-b from-[#9faff6] to-[#748bf2]'
                  style={{
                    clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)',
                    borderRadius: '8px',
                  }}
                ></div>
              </div>

              {/* Center Line - Exact positioning from Figma */}
              <div
                className='absolute h-[2px] w-[1083px] bg-[#748bf2]'
                style={{ left: '6px', top: '91px' }}
              ></div>

              {/* Percentage Badges - Exact positioning and styling from Figma */}
              {/* New lead badge */}
              <div
                className='absolute bg-white flex items-center justify-center p-[6px] rounded-[4px]'
                style={{ left: '52px', top: '79px', width: '41px', height: '27px' }}
              >
                <div className='text-[10px] font-medium text-[#5d5f66]'>100%</div>
              </div>

              {/* MQL abroad badge */}
              <div
                className='absolute bg-white flex items-center justify-center p-[6px] rounded-[4px]'
                style={{ left: '188px', top: '79px', width: '35px', height: '27px' }}
              >
                <div className='text-[10px] font-medium text-[#5d5f66]'>65%</div>
              </div>

              {/* SQL qualified badge */}
              <div
                className='absolute bg-white flex items-center justify-center p-[6px] rounded-[4px]'
                style={{ left: '335px', top: '79px', width: '35px', height: '27px' }}
              >
                <div className='text-[10px] font-medium text-[#5d5f66]'>65%</div>
              </div>

              {/* Doc upload badge */}
              <div
                className='absolute bg-gray-200 flex items-center justify-center p-[6px] rounded-[4px]'
                style={{ left: '472px', top: '79px', width: '33px', height: '26px' }}
              >
                <div className='text-[12px] font-semibold text-[#7c7e84]'>0%</div>
              </div>

              {/* Login badge */}
              <div
                className='absolute bg-gray-200 flex items-center justify-center p-[6px] rounded-[4px]'
                style={{ left: '600px', top: '79px', width: '33px', height: '26px' }}
              >
                <div className='text-[12px] font-semibold text-[#7c7e84]'>0%</div>
              </div>

              {/* Sanction badge */}
              <div
                className='absolute bg-gray-200 flex items-center justify-center p-[6px] rounded-[4px]'
                style={{ left: '735px', top: '79px', width: '34px', height: '26px' }}
              >
                <div className='text-[12px] font-semibold text-[#7c7e84]'>0%</div>
              </div>

              {/* PF Paid badge */}
              <div
                className='absolute bg-gray-200 flex items-center justify-center p-[6px] rounded-[4px]'
                style={{ left: '871px', top: '79px', width: '35px', height: '26px' }}
              >
                <div className='text-[12px] font-semibold text-[#7c7e84]'>0%</div>
              </div>

              {/* Disburse badge */}
              <div
                className='absolute bg-gray-200 flex items-center justify-center p-[6px] rounded-[4px]'
                style={{ left: '1005px', top: '79px', width: '35px', height: '26px' }}
              >
                <div className='text-[12px] font-semibold text-[#7c7e84]'>0%</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Campaign Performance Analysis */}
        <CampaignPerformanceAnalysis />

        {/* Leads Analysis Charts - Side by Side */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {/* Leads by Source - Updated to match Figma design */}
          <div className='bg-white rounded-lg p-4 shadow-sm border border-gray-100'>
            <h3 className='text-base font-semibold text-gray-800 leading-6 mb-4'>
              Leads by source
            </h3>
            <div className='relative w-full h-[280px]'>
              <svg width='100%' height='100%' viewBox='0 0 525 280' className='overflow-visible'>
                {/* Define gradient for bars matching Figma */}
                <defs>
                  <linearGradient id='figmaBarGradient' x1='0%' y1='0%' x2='100%' y2='0%'>
                    <stop offset='0%' stopColor='#9faff6' />
                    <stop offset='100%' stopColor='#748bf2' />
                  </linearGradient>
                </defs>

                {/* X-axis line */}
                <line x1='64' y1='260' x2='515' y2='260' stroke='#748bf2' strokeWidth='1' />

                {/* Y-axis line */}
                <line x1='64' y1='28' x2='64' y2='260' stroke='#748bf2' strokeWidth='1' />

                {/* Bars and labels */}
                {leadsBySourceData.map((item, index) => {
                  const y = 50 + index * 40;
                  const barWidth = (item.value / 500) * 450; // Scale to max 500
                  const barX = 64;
                  const barY = y - 15;
                  const barHeight = 30;
                  const percentageX = 64 + barWidth + 12; // Increased spacing

                  return (
                    <g key={index}>
                      {/* Source name (Y-axis label) */}
                      <text
                        x='60'
                        y={y + 4}
                        textAnchor='end'
                        fontSize='9'
                        fill='#7c7e84'
                        fontFamily='Plus Jakarta Sans, sans-serif'
                        fontWeight='500'
                      >
                        {item.source}
                      </text>

                      {/* Bar */}
                      <rect
                        x={barX}
                        y={barY}
                        width={barWidth}
                        height={barHeight}
                        fill='url(#figmaBarGradient)'
                        rx='5'
                        ry='5'
                      />

                      {/* Percentage badge */}
                      <rect
                        x={percentageX}
                        y={barY + 5}
                        width='45'
                        height='20'
                        fill='white'
                        rx='4'
                        ry='4'
                        stroke='#e5e7eb'
                        strokeWidth='1'
                      />
                      <text
                        x={percentageX + 22.5}
                        y={y + 4}
                        textAnchor='middle'
                        fontSize='8'
                        fill='#5d5f66'
                        fontFamily='Plus Jakarta Sans, sans-serif'
                        fontWeight='500'
                      >
                        {item.percent}%
                      </text>
                    </g>
                  );
                })}

                {/* X-axis tick marks and labels */}
                {[0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500].map((tick, index) => {
                  const x = 64 + (tick / 500) * 450;
                  return (
                    <g key={index}>
                      <line x1={x} y1='260' x2={x} y2='265' stroke='#9ca3af' strokeWidth='1' />
                      <text
                        x={x}
                        y='275'
                        textAnchor='middle'
                        fill='#7c7e84'
                        fontFamily='Plus Jakarta Sans, sans-serif'
                        fontSize='9'
                        fontWeight='500'
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Leads by Assignees - Updated to match Figma design */}
          <div className='bg-white rounded-lg p-4 shadow-sm border border-gray-100'>
            <h3 className='text-base font-semibold text-gray-800 leading-6 mb-4'>
              Leads by assignees
            </h3>
            <div className='relative w-full h-[280px]'>
              <svg width='100%' height='100%' viewBox='0 0 525 280' className='overflow-visible'>
                {/* Define gradient for bars matching Figma */}
                <defs>
                  <linearGradient id='figmaAssigneeBarGradient' x1='0%' y1='0%' x2='100%' y2='0%'>
                    <stop offset='0%' stopColor='#9faff6' />
                    <stop offset='100%' stopColor='#748bf2' />
                  </linearGradient>
                </defs>

                {/* X-axis line */}
                <line x1='64' y1='260' x2='515' y2='260' stroke='#748bf2' strokeWidth='1' />

                {/* Y-axis line */}
                <line x1='64' y1='28' x2='64' y2='260' stroke='#748bf2' strokeWidth='1' />

                {/* Bars and labels */}
                {leadsByAssigneesData.map((item, index) => {
                  const y = 50 + index * 40;
                  const barWidth = (item.value / 500) * 450; // Scale to max 500
                  const barX = 64;
                  const barY = y - 15;
                  const barHeight = 30;
                  const percentageX = 64 + barWidth + 12; // Increased spacing

                  return (
                    <g key={index}>
                      {/* Assignee name (Y-axis label) */}
                      <text
                        x='60'
                        y={y + 4}
                        textAnchor='end'
                        fontSize='9'
                        fill='#7c7e84'
                        fontFamily='Plus Jakarta Sans, sans-serif'
                        fontWeight='500'
                      >
                        {item.assignee}
                      </text>

                      {/* Bar */}
                      <rect
                        x={barX}
                        y={barY}
                        width={barWidth}
                        height={barHeight}
                        fill='url(#figmaAssigneeBarGradient)'
                        rx='5'
                        ry='5'
                      />

                      {/* Percentage badge */}
                      <rect
                        x={percentageX}
                        y={barY + 5}
                        width='45'
                        height='20'
                        fill='white'
                        rx='4'
                        ry='4'
                        stroke='#e5e7eb'
                        strokeWidth='1'
                      />
                      <text
                        x={percentageX + 22.5}
                        y={y + 4}
                        textAnchor='middle'
                        fontSize='8'
                        fill='#5d5f66'
                        fontFamily='Plus Jakarta Sans, sans-serif'
                        fontWeight='500'
                      >
                        {item.percent}%
                      </text>
                    </g>
                  );
                })}

                {/* X-axis tick marks and labels */}
                {[0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500].map((tick, index) => {
                  const x = 64 + (tick / 500) * 450;
                  return (
                    <g key={index}>
                      <line x1={x} y1='260' x2={x} y2='265' stroke='#9ca3af' strokeWidth='1' />
                      <text
                        x={x}
                        y='275'
                        textAnchor='middle'
                        fill='#7c7e84'
                        fontFamily='Plus Jakarta Sans, sans-serif'
                        fontSize='9'
                        fontWeight='500'
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Donut Charts - Properly organized for symmetry */}
        {/* Top Row: Course of Study and Application Status */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          <DonutChart title={donutChartsData.course.title} data={donutChartsData.course.data} />
          <DonutChart
            title={donutChartsData.applicationStatus.title}
            data={donutChartsData.applicationStatus.data}
          />
        </div>

        {/* Bottom Row: Country of Study and Program of Study */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          <DonutChart title={donutChartsData.country.title} data={donutChartsData.country.data} />
          <DonutChart title={donutChartsData.program.title} data={donutChartsData.program.data} />
        </div>

        {/* Leads Generated by Day */}
        <Card className='bg-white shadow-sm border border-gray-100'>
          <CardHeader className='pb-4'>
            <LeadsGeneratedHeader
              dateRangeValue={dateRangeValue}
              sourceValue={sourceValue}
              campaignValue={campaignValue}
              onDateRangeChange={setDateRangeValue}
              onSourceChange={setSourceValue}
              onCampaignChange={setCampaignValue}
            />
          </CardHeader>
          <CardContent className='pt-0'>
            <div className='h-80 bg-white rounded-lg p-4'>
              <ResponsiveContainer width='100%' height='100%'>
                <AreaChart data={leadsGeneratedData}>
                  <defs>
                    <linearGradient id='metaAdGradient' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#3B5BFF' stopOpacity={0.8} />
                      <stop offset='95%' stopColor='#3B5BFF' stopOpacity={0.1} />
                    </linearGradient>
                    <linearGradient id='totalLeadsGradient' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='5%' stopColor='#8A9EFF' stopOpacity={0.8} />
                      <stop offset='95%' stopColor='#8A9EFF' stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray='3 3' stroke='#e5e7eb' />
                  <XAxis
                    dataKey='date'
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6b7280', fontWeight: '500' }}
                    interval='preserveStartEnd'
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6b7280', fontWeight: '500' }}
                    tickFormatter={value => value.toLocaleString()}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow:
                        '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                      padding: '12px',
                    }}
                    labelStyle={{ color: '#374151', fontWeight: '600', fontSize: '14px' }}
                    formatter={(value: number, name: string) => {
                      if (name === 'metaAdLeads') {
                        return [value.toLocaleString(), 'Meta Ad leads'];
                      }
                      return [value.toLocaleString(), 'Total leads'];
                    }}
                  />
                  <Area
                    type='monotone'
                    dataKey='metaAdLeads'
                    stackId='1'
                    stroke='#3B5BFF'
                    strokeWidth={2}
                    fill='url(#metaAdGradient)'
                    dot={{ fill: '#3B5BFF', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#3B5BFF', strokeWidth: 2, fill: 'white' }}
                  />
                  <Area
                    type='monotone'
                    dataKey='totalLeads'
                    stackId='1'
                    stroke='#8A9EFF'
                    strokeWidth={2}
                    fill='url(#totalLeadsGradient)'
                    dot={{ fill: '#8A9EFF', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#8A9EFF', strokeWidth: 2, fill: 'white' }}
                  />
                  <Legend
                    verticalAlign='bottom'
                    height={36}
                    iconType='rect'
                    wrapperStyle={{
                      paddingTop: '20px',
                      fontSize: '14px',
                      fontWeight: '500',
                    }}
                    formatter={(value: string) => {
                      if (value === 'metaAdLeads') return 'Meta Ad leads';
                      if (value === 'totalLeads') return 'Total leads';
                      return value;
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
