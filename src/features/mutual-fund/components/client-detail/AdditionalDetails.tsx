import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AdditionalDetailsProps {
  isExpanded: boolean;
  onToggle: () => void;
}

export default function AdditionalDetails({ isExpanded, onToggle }: AdditionalDetailsProps) {
  const [activeTab, setActiveTab] = useState<'personal' | 'basic' | 'bank' | 'mandate' | 'nominee'>(
    'personal'
  );
  const [nominees, setNominees] = useState([
    { id: 1, name: 'Aarav Mahajan', relation: 'Son', allocation: '50%' },
    { id: 2, name: 'Jaya Mahajan', relation: 'Mother', allocation: '50%' },
  ] as { id: number; name: string; relation: string; allocation: string }[]);

  // future: can prefill a nominee quickly without dialog if needed
  const [mandates, setMandates] = useState([
    {
      id: 1,
      bank: 'State Bank of India',
      account: '************4646',
      mandateId: 'SBIN0002145',
      amount: '₹1,00,000',
      status: 'approved' as const,
    },
    {
      id: 2,
      bank: 'HDFC bank',
      account: '************4646',
      mandateId: 'SBIN0002145',
      amount: '₹50,000',
      status: 'pending' as const,
    },
  ]);

  const [isNomineeDialogOpen, setIsNomineeDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    dob: '',
    relation: '',
    idType: 'Aadhaar card',
    idLast4: '',
    email: '',
    mobile: '',
    allocation: '',
    address: '',
    pincode: '',
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const saveNominee = () => {
    const nextId = nominees.length + 1;
    setNominees([
      ...nominees,
      {
        id: nextId,
        name: form.name || `Nominee ${nextId}`,
        relation: form.relation || 'Relation',
        allocation: form.allocation ? `${form.allocation}%` : '0%',
      },
    ]);
    setIsNomineeDialogOpen(false);
  };

  // Add Mandate dialog state
  const [isMandateDialogOpen, setIsMandateDialogOpen] = useState(false);
  const [mandateForm, setMandateForm] = useState({
    bank: '',
    account: '',
    mandateId: '',
    amount: '',
  });
  const handleMandateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMandateForm(p => ({ ...p, [name]: value }));
  };
  const saveMandate = () => {
    const nextId = mandates.length + 1;
    setMandates([
      ...mandates,
      {
        id: nextId,
        bank: mandateForm.bank || 'State Bank of India',
        account: mandateForm.account || '************0000',
        mandateId: mandateForm.mandateId || 'SBIN0000000',
        amount: mandateForm.amount || '₹0',
        status: 'pending',
      },
    ]);
    setIsMandateDialogOpen(false);
  };

  return (
    <>
      <Card className='border border-gray-200 shadow-sm bg-white'>
        <CardContent className='p-3 sm:p-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-sm font-medium text-gray-900'>Additional client details</h3>
            <Button
              variant='ghost'
              size='sm'
              onClick={onToggle}
              className='text-gray-500 hover:text-gray-700 h-5 w-5 p-0'
            >
              <ChevronDown
                className={`h-3 w-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              />
            </Button>
          </div>

          {isExpanded && (
            <div className='mt-3'>
              {/* Tabs */}
              <div className='flex flex-wrap gap-2'>
                {(
                  [
                    { key: 'personal', label: 'Personal details' },
                    { key: 'basic', label: 'Basic details' },
                    { key: 'bank', label: 'Bank details' },
                    { key: 'mandate', label: 'Mandate details' },
                    { key: 'nominee', label: 'Nominee details' },
                  ] as const
                ).map(tab => (
                  <Button
                    key={tab.key}
                    variant='outline'
                    size='sm'
                    onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      'h-7 rounded-md px-3 text-xs',
                      activeTab === tab.key
                        ? 'border-blue-500 text-blue-600 bg-blue-50'
                        : 'text-gray-600 border-gray-200'
                    )}
                  >
                    {tab.label}
                  </Button>
                ))}
              </div>

              {/* Panels */}
              <div className='mt-4 rounded-lg bg-white p-4'>
                {activeTab === 'personal' && (
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3'>
                    <div>
                      <p className='text-xs text-gray-500'>PAN number:</p>
                      <p className='text-sm font-medium text-gray-900'>FTFBP9874K</p>
                    </div>
                    <div>
                      <p className='text-xs text-gray-500'>DOB:</p>
                      <p className='text-sm font-medium text-gray-900'>04 Aug 99</p>
                    </div>
                    <div>
                      <p className='text-xs text-gray-500'>Gender:</p>
                      <p className='text-sm font-medium text-gray-900'>Male</p>
                    </div>
                    <div>
                      <p className='text-xs text-gray-500'>Address:</p>
                      <p className='text-sm font-medium text-gray-900'>Baner, Pune, Maharashtra</p>
                    </div>
                  </div>
                )}

                {activeTab === 'basic' && (
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3'>
                    <div>
                      <p className='text-xs text-gray-500'>Father’s name:</p>
                      <p className='text-sm font-medium text-gray-900'>Rohit Mahajan</p>
                    </div>
                    <div>
                      <p className='text-xs text-gray-500'>Mother’s name:</p>
                      <p className='text-sm font-medium text-gray-900'>Jaya Mahajan</p>
                    </div>

                    <div>
                      <p className='text-xs text-gray-500'>Marital status:</p>
                      <p className='text-sm font-medium text-gray-900'>Married</p>
                    </div>
                    <div>
                      <p className='text-xs text-gray-500'>Annual income:</p>
                      <p className='text-sm font-medium text-gray-900'>25 - 30 LPA</p>
                    </div>

                    <div>
                      <p className='text-xs text-gray-500'>Source of income:</p>
                      <p className='text-sm font-medium text-gray-900'>Salaried</p>
                    </div>
                    <div>
                      <p className='text-xs text-gray-500'>Occupation:</p>
                      <p className='text-sm font-medium text-gray-900'>Professional</p>
                    </div>

                    <div>
                      <p className='text-xs text-gray-500'>Risk appetite:</p>
                      <p className='text-sm font-medium text-gray-900'>Moderate</p>
                    </div>
                  </div>
                )}
                {activeTab === 'bank' && (
                  <div className='space-y-6'>
                    {[
                      { id: 1, primary: true },
                      { id: 2, primary: false },
                      { id: 3, primary: false },
                    ].map((bank, index, arr) => (
                      <div key={bank.id}>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3'>
                          <div>
                            <div className='flex items-center gap-2'>
                              <p className='text-xs text-gray-500'>{`Bank name ${bank.id}:`}</p>
                              {bank.primary && (
                                <span className='rounded-full border border-blue-200 bg-blue-50 text-blue-600 text-[10px] px-2 py-0.5'>
                                  Primary
                                </span>
                              )}
                            </div>
                            <p className='text-sm font-medium text-gray-900'>State Bank of India</p>
                          </div>
                          <div>
                            <p className='text-xs text-gray-500'>Account number</p>
                            <p className='text-sm font-medium text-gray-900'>************4646</p>
                          </div>

                          <div>
                            <p className='text-xs text-gray-500'>IFSC code:</p>
                            <p className='text-sm font-medium text-gray-900'>SBIN0002145</p>
                          </div>
                          <div>
                            <p className='text-xs text-gray-500'>Branch name:</p>
                            <p className='text-sm font-medium text-gray-900'>Baner</p>
                          </div>
                        </div>
                        {index < arr.length - 1 && (
                          <div className='mt-6 border-t border-gray-200' />
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'mandate' && (
                  <div className='space-y-4'>
                    {mandates.length === 0 && (
                      <>
                        <p className='text-sm text-gray-600'>No mandate details available.</p>
                        <Button
                          variant='outline'
                          size='sm'
                          className='h-8'
                          onClick={() => setIsMandateDialogOpen(true)}
                        >
                          Add mandate
                        </Button>
                      </>
                    )}
                    {mandates.length > 0 && (
                      <div className='space-y-6'>
                        {mandates.map((m, index) => (
                          <div key={m.id}>
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3'>
                              <div>
                                <p className='text-xs text-gray-500'>Bank name:</p>
                                <p className='text-sm font-medium text-gray-900'>{m.bank}</p>
                              </div>
                              <div>
                                <p className='text-xs text-gray-500'>Account number</p>
                                <p className='text-sm font-medium text-gray-900'>{m.account}</p>
                              </div>
                              <div>
                                <p className='text-xs text-gray-500'>Mandate ID:</p>
                                <p className='text-sm font-medium text-gray-900'>{m.mandateId}</p>
                              </div>
                              <div>
                                <p className='text-xs text-gray-500'>Mandate amt:</p>
                                <p className='text-sm font-medium text-gray-900'>{m.amount}</p>
                              </div>
                              <div>
                                <p className='text-xs text-gray-500'>Mandate status:</p>
                                <div className='mt-1'>
                                  {m.status === 'approved' ? (
                                    <span className='rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600 text-[10px] px-2 py-0.5'>
                                      Approved
                                    </span>
                                  ) : (
                                    <span className='rounded-full border border-amber-200 bg-amber-50 text-amber-700 text-[10px] px-2 py-0.5'>
                                      Pending
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            {index < mandates.length - 1 && (
                              <div className='mt-6 border-t border-gray-200' />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    <Button
                      variant='outline'
                      size='sm'
                      className='h-8'
                      onClick={() => setIsMandateDialogOpen(true)}
                    >
                      Add mandate
                    </Button>
                  </div>
                )}
                {activeTab === 'nominee' && (
                  <div className='space-y-4'>
                    <div className='space-y-6'>
                      {nominees.map((n, index) => (
                        <div key={n.id}>
                          <div className='grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-3'>
                            <div>
                              <p className='text-xs text-gray-500'>Nominee name:</p>
                              <p className='text-sm font-medium text-gray-900'>{n.name}</p>
                            </div>
                            <div>
                              <p className='text-xs text-gray-500'>Relationship:</p>
                              <p className='text-sm font-medium text-gray-900'>{n.relation}</p>
                            </div>
                            <div>
                              <p className='text-xs text-gray-500'>Allocation:</p>
                              <p className='text-sm font-medium text-gray-900'>{n.allocation}</p>
                            </div>
                          </div>
                          {index < nominees.length - 1 && (
                            <div className='mt-6 border-t border-gray-200' />
                          )}
                        </div>
                      ))}
                    </div>
                    <Button
                      variant='outline'
                      size='sm'
                      onClick={() => setIsNomineeDialogOpen(true)}
                      className='h-7 text-xs'
                    >
                      Add nominee
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Nominee Dialog */}
      <Dialog open={isNomineeDialogOpen} onOpenChange={setIsNomineeDialogOpen}>
        <DialogContent className='p-0 overflow-hidden w-[95vw] sm:w-auto sm:max-w-xl max-h-[85vh]'>
          <div>
            {/* content */}
            <div className='p-4 sm:p-6 overflow-y-auto'>
              <DialogHeader>
                <DialogTitle>Add nominee</DialogTitle>
              </DialogHeader>

              <div className='mt-4 space-y-4'>
                <div>
                  <Label className='text-xs'>Nominee name *</Label>
                  <Input
                    name='name'
                    value={form.name}
                    onChange={handleFormChange}
                    placeholder='Anita Gupta'
                    className='mt-1'
                  />
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                  <div>
                    <Label className='text-xs'>Date of birth *</Label>
                    <Input
                      name='dob'
                      value={form.dob}
                      onChange={handleFormChange}
                      placeholder='07 Aug 1972'
                      className='mt-1'
                    />
                  </div>
                  <div>
                    <Label className='text-xs'>Relation *</Label>
                    <Select onValueChange={v => setForm(p => ({ ...p, relation: v }))}>
                      <SelectTrigger className='mt-1'>
                        <SelectValue placeholder='Select relation' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Mother'>Mother</SelectItem>
                        <SelectItem value='Father'>Father</SelectItem>
                        <SelectItem value='Spouse'>Spouse</SelectItem>
                        <SelectItem value='Son'>Son</SelectItem>
                        <SelectItem value='Daughter'>Daughter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                  <div>
                    <Label className='text-xs'>Nominee ID *</Label>
                    <Select onValueChange={v => setForm(p => ({ ...p, idType: v }))}>
                      <SelectTrigger className='mt-1'>
                        <SelectValue placeholder='Aadhaar card' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Aadhaar card'>Aadhaar card</SelectItem>
                        <SelectItem value='PAN'>PAN</SelectItem>
                        <SelectItem value='Passport'>Passport</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className='text-xs'>Nominee ID number *</Label>
                    <Input
                      name='idLast4'
                      value={form.idLast4}
                      onChange={handleFormChange}
                      placeholder='2688'
                      className='mt-1'
                    />
                  </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                  <div>
                    <Label className='text-xs'>Nominee email ID</Label>
                    <Input
                      name='email'
                      value={form.email}
                      onChange={handleFormChange}
                      placeholder='name@email.com'
                      className='mt-1'
                    />
                  </div>
                  <div>
                    <Label className='text-xs'>Nominee mobile number</Label>
                    <Input
                      name='mobile'
                      value={form.mobile}
                      onChange={handleFormChange}
                      placeholder='+91 9876543210'
                      className='mt-1'
                    />
                  </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                  <div>
                    <Label className='text-xs'>Allocation% *</Label>
                    <Input
                      name='allocation'
                      value={form.allocation}
                      onChange={handleFormChange}
                      placeholder='50'
                      className='mt-1'
                    />
                  </div>
                  <div />
                </div>

                <div>
                  <Label className='text-xs'>Full nominee address *</Label>
                  <Input
                    name='address'
                    value={form.address}
                    onChange={handleFormChange}
                    placeholder='Baner, Pune, Maharashtra'
                    className='mt-1'
                  />
                </div>
                <div>
                  <Label className='text-xs'>Pincode *</Label>
                  <Input
                    name='pincode'
                    value={form.pincode}
                    onChange={handleFormChange}
                    placeholder='411045'
                    className='mt-1'
                  />
                </div>
              </div>

              <DialogFooter className='mt-6'>
                <Button onClick={saveNominee}>Save</Button>
              </DialogFooter>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      {/* Add Mandate Dialog */}
      <Dialog open={isMandateDialogOpen} onOpenChange={setIsMandateDialogOpen}>
        <DialogContent className='p-0 overflow-hidden w-[95vw] sm:w-[720px] sm:max-w-2xl bg-white rounded-lg'>
          <div className='p-4 sm:p-6'>
            <DialogHeader>
              <DialogTitle>Add mandate details</DialogTitle>
            </DialogHeader>
            <div className='mt-4 space-y-4'>
              <div>
                <Label className='text-xs'>Bank name*</Label>
                <Input
                  name='bank'
                  value={mandateForm.bank}
                  onChange={handleMandateChange}
                  placeholder='State Bank of India'
                  className='mt-1'
                />
              </div>
              <div>
                <Label className='text-xs'>Account number*</Label>
                <Input
                  name='account'
                  value={mandateForm.account}
                  onChange={handleMandateChange}
                  placeholder='376458264599'
                  className='mt-1'
                />
              </div>
              <div>
                <Label className='text-xs'>Mandate ID*</Label>
                <Input
                  name='mandateId'
                  value={mandateForm.mandateId}
                  onChange={handleMandateChange}
                  placeholder='SBIN0002145'
                  className='mt-1'
                />
              </div>
              <div>
                <Label className='text-xs'>Mandate amount*</Label>
                <Input
                  name='amount'
                  value={mandateForm.amount}
                  onChange={handleMandateChange}
                  placeholder='₹1,00,000'
                  className='mt-1'
                />
              </div>
            </div>
            <DialogFooter className='mt-6 flex justify-center'>
              <Button onClick={saveMandate}>Authorise now</Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
