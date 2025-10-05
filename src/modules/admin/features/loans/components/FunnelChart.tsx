import React from 'react';
import { motion } from 'framer-motion';
import { Tooltip as ReactTooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import { funnelData, FunnelStage } from './funnelData';

interface FunnelChartProps {
  className?: string;
  data?: FunnelStage[];
}

export const FunnelChart: React.FC<FunnelChartProps> = ({ className = '', data = funnelData }) => {
  // Add error boundary and fallback
  try {
    return (
      <div className={`w-full bg-white rounded-lg shadow-sm p-6 md:p-8 ${className}`}>
        {/* Header */}
        <div className='flex justify-between items-center mb-6 md:mb-8'>
          <h2 className='text-lg md:text-xl font-semibold text-gray-800'>Lead stage funnel</h2>

          <div className='relative'>
            <select className='border border-blue-200 rounded-lg px-3 md:px-4 py-2 text-sm md:text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white'>
              <option>Source A</option>
              <option>Source B</option>
              <option>Source C</option>
            </select>
          </div>
        </div>

        {/* Funnel Container */}
        <div className='relative flex items-center justify-between w-full overflow-x-auto'>
          {/* Center line */}
          <div className='absolute top-1/2 left-0 w-full h-[2px] bg-blue-200 z-0'></div>

          {/* Funnel Stages */}
          <div className='flex items-center justify-between w-full min-w-[800px] gap-2 md:gap-4'>
            {data.map((stage, index) => {
              const blockWidth = stage.value > 0 ? Math.max(60, stage.value * 2) : 40;
              const blockHeight = stage.value > 0 ? Math.max(60, 120 - index * 8) : 40;

              return (
                <div key={index} className='relative flex flex-col items-center z-10 flex-shrink-0'>
                  {/* Funnel block */}
                  <motion.div
                    data-tooltip-id={`tooltip-${index}`}
                    data-tooltip-content={stage.info}
                    className='relative cursor-pointer'
                    initial={{ opacity: 0, scale: 0.9, rotateX: -90 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                      ease: 'easeOut',
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: '0 8px 25px rgba(59,130,246,0.3)',
                      transition: { duration: 0.2 },
                    }}
                    style={{
                      width: `${blockWidth}px`,
                      height: `${blockHeight}px`,
                      transform: 'skewX(-8deg)',
                      background:
                        stage.value > 0
                          ? `linear-gradient(to bottom, ${stage.color || '#A8B8FF'}, #5D6BF8)`
                          : '#e5e7eb',
                      borderRadius: '6px',
                      boxShadow:
                        stage.value > 0
                          ? '0 4px 12px rgba(0,0,0,0.1)'
                          : '0 2px 4px rgba(0,0,0,0.05)',
                    }}
                  />

                  {/* Percentage box */}
                  <motion.div
                    className='absolute top-1/2 transform -translate-y-1/2 bg-white text-gray-700 font-semibold px-2 md:px-3 py-1 rounded-md shadow-sm border border-gray-200 text-xs md:text-sm'
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1 + 0.3,
                    }}
                  >
                    {stage.value}%
                  </motion.div>

                  {/* Stage label */}
                  <motion.p
                    className='text-xs md:text-sm text-gray-500 mt-3 whitespace-nowrap text-center'
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1 + 0.4,
                    }}
                  >
                    {stage.stage}
                  </motion.p>

                  {/* Tooltip */}
                  <ReactTooltip
                    id={`tooltip-${index}`}
                    place='top'
                    className='max-w-xs'
                    style={{
                      backgroundColor: '#374151',
                      color: 'white',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      zIndex: 1000,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile responsive note */}
        <div className='mt-4 text-xs text-gray-400 text-center md:hidden'>
          Scroll horizontally to view all stages
        </div>
      </div>
    );
  } catch (error) {
    console.error('FunnelChart Error:', error);
    return (
      <div className={`w-full bg-white rounded-lg shadow-sm p-6 ${className}`}>
        <div className='text-center text-gray-500'>
          <h3 className='text-lg font-semibold mb-2'>Lead Stage Funnel</h3>
          <p>Funnel chart is loading...</p>
        </div>
      </div>
    );
  }
};

export default FunnelChart;
