import React from 'react';
import { FunnelChart } from './FunnelChart';

// Test component to demonstrate the funnel chart
export const FunnelChartDemo: React.FC = () => {
  return (
    <div className='min-h-screen bg-gray-50 p-4'>
      <div className='max-w-6xl mx-auto'>
        <h1 className='text-2xl font-bold text-gray-800 mb-6'>Lead Stage Funnel Demo</h1>
        <FunnelChart />
      </div>
    </div>
  );
};

export default FunnelChartDemo;
