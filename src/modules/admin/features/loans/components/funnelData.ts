export interface FunnelStage {
  stage: string;
  value: number;
  info: string;
  color?: string;
}

export const funnelData: FunnelStage[] = [
  {
    stage: 'New lead',
    value: 100,
    info: 'All incoming leads from various sources including Meta ads, direct website, Google ads, and organic traffic.',
    color: '#A8B8FF',
  },
  {
    stage: 'MQL abroad',
    value: 65,
    info: 'Marketing Qualified Leads from abroad - leads that have shown interest in studying overseas.',
    color: '#A8B8FF',
  },
  {
    stage: 'SQL qualified',
    value: 42,
    info: 'Sales Qualified Leads - leads that have been qualified by the sales team and are ready for engagement.',
    color: '#A8B8FF',
  },
  {
    stage: 'Doc upload',
    value: 0,
    info: 'Users who have uploaded required documentation for loan processing.',
    color: '#e5e7eb',
  },
  {
    stage: 'Login',
    value: 0,
    info: 'Users who have completed the login process and accessed the platform.',
    color: '#e5e7eb',
  },
  {
    stage: 'Sanction',
    value: 0,
    info: 'Loan sanction stage - where eligibility is determined and loan is approved.',
    color: '#e5e7eb',
  },
  {
    stage: 'PF Paid',
    value: 0,
    info: 'Processing fee paid - users who have completed the payment for loan processing.',
    color: '#e5e7eb',
  },
  {
    stage: 'Disburse',
    value: 0,
    info: 'Final stage - loan amount has been disbursed to the student.',
    color: '#e5e7eb',
  },
];
