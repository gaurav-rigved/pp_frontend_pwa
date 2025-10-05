import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, ChevronLeft, ChevronRight, MoreHorizontal, ChevronDown } from 'lucide-react';

interface Holding {
  name: string;
  percentage: string;
  currentValue: number;
  equity: number;
  equityPercent: string;
  nonEquity: number;
  nonEquityPercent: string;
  sipValue: number;
  sipCount: number;
}

interface HoldingsTableProps {
  holdings: Holding[];
}

export default function HoldingsTable({ holdings }: HoldingsTableProps) {
  return (
    <Card className='bg-white rounded-[8px] shadow-sm border border-gray-100'>
      <CardContent className='p-4'>
        {/* Tabs */}
        <Tabs defaultValue='holdings' className='w-full'>
          <TabsList className='grid grid-cols-5 w-full mb-4'>
            <TabsTrigger value='clients'>Clients</TabsTrigger>
            <TabsTrigger value='holdings'>Holdings</TabsTrigger>
            <TabsTrigger value='transactions'>Transactions</TabsTrigger>
            <TabsTrigger value='sips'>SIPs</TabsTrigger>
            <TabsTrigger value='proposals'>Proposals</TabsTrigger>
          </TabsList>

          {/* Search bar */}
          <div className='mb-4'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
              <Input
                placeholder='Search name of the fund / scheme'
                className='pl-10 border-gray-200'
              />
            </div>
          </div>

          {/* Holdings content */}
          <TabsContent value='holdings' className='space-y-4'>
            {holdings.map((holding, index) => (
              <Card key={index} className='bg-white border border-gray-200 rounded-[8px]'>
                <CardContent className='p-3'>
                  {/* Header */}
                  <div className='bg-[#f3f6f9] border border-gray-200 rounded-t-[8px] px-3 py-2 mb-3'>
                    <h4 className='text-base font-semibold text-[#353740]'>
                      {holding.name} ({holding.percentage})
                    </h4>
                  </div>

                  {/* Details grid */}
                  <div className='grid grid-cols-5 gap-4 text-sm'>
                    <div>
                      <div className='text-[#7c7e84] font-medium mb-1'>Current value:</div>
                      <div className='font-semibold text-[#353740]'>
                        ₹{holding.currentValue.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className='text-[#7c7e84] font-medium mb-1'>Equity:</div>
                      <div className='font-semibold text-[#353740]'>
                        ₹{holding.equity.toLocaleString()} ({holding.equityPercent})
                      </div>
                    </div>
                    <div>
                      <div className='text-[#7c7e84] font-medium mb-1'>Non equity:</div>
                      <div className='font-semibold text-[#353740]'>
                        ₹{holding.nonEquity.toLocaleString()} ({holding.nonEquityPercent})
                      </div>
                    </div>
                    <div>
                      <div className='text-[#7c7e84] font-medium mb-1'>SIP value:</div>
                      <div className='font-semibold text-[#353740]'>
                        ₹{holding.sipValue.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className='text-[#7c7e84] font-medium mb-1'>SIP count:</div>
                      <div className='font-semibold text-[#353740]'>{holding.sipCount}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Pagination */}
            <div className='flex items-center justify-between pt-4'>
              <div className='flex items-center gap-1'>
                <Button variant='outline' size='sm' className='w-8 h-8 p-0'>
                  <ChevronLeft className='w-4 h-4' />
                </Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  1
                </Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  2
                </Button>
                <Button className='w-9 h-9 text-xs bg-[#f9faff] text-[#353740]'>3</Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  4
                </Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  5
                </Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  6
                </Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  7
                </Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  8
                </Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  <MoreHorizontal className='w-4 h-4' />
                </Button>
                <Button variant='outline' size='sm' className='w-9 h-9 text-xs'>
                  99
                </Button>
                <Button variant='outline' size='sm' className='w-8 h-8 p-0'>
                  <ChevronRight className='w-4 h-4' />
                </Button>
              </div>

              <div className='flex items-center gap-2'>
                <span className='text-sm text-[#9ea0a6]'>05 per page</span>
                <ChevronDown className='w-4 h-4 text-[#9ea0a6]' />
              </div>
            </div>
          </TabsContent>

          {/* Placeholder for other tabs */}
          <TabsContent value='clients'>
            <div className='text-center py-8 text-gray-500'>
              <p>Clients content will be displayed here</p>
            </div>
          </TabsContent>
          <TabsContent value='transactions'>
            <div className='text-center py-8 text-gray-500'>
              <p>Transactions content will be displayed here</p>
            </div>
          </TabsContent>
          <TabsContent value='sips'>
            <div className='text-center py-8 text-gray-500'>
              <p>SIPs content will be displayed here</p>
            </div>
          </TabsContent>
          <TabsContent value='proposals'>
            <div className='text-center py-8 text-gray-500'>
              <p>Proposals content will be displayed here</p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
