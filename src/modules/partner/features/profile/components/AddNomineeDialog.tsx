import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { Checkbox } from '@/components/ui/checkbox';
import { useAddNominee, useValidateNomineeAllocation } from '../hooks/useNominee';
import { nomineeService } from '../services/nomineeService';
import {
  AddNomineeRequest,
  NomineeDetails,
  IdentityDetails,
  GuardianDetails,
} from '../types/profile';

interface FormData {
  // Nominee details
  name: string;
  dateOfBirth: string;
  relationship: string;
  allocationPercentage: string;

  // Address
  street: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;

  // Contact (optional for minors)
  mobile: string;
  email: string;

  // Identity
  identityType: string;
  identityNumber: string;

  // Guardian details (for minors)
  guardianName: string;
  guardianRelationship: string;
  guardianMobile: string;
  guardianEmail: string;
  guardianPan: string;
  guardianStreet: string;
  guardianCity: string;
  guardianState: string;
  guardianPinCode: string;
  guardianCountry: string;
}

const initialFormData: FormData = {
  name: '',
  dateOfBirth: '',
  relationship: '',
  allocationPercentage: '',
  street: '',
  city: '',
  state: '',
  pinCode: '',
  country: 'India',
  mobile: '',
  email: '',
  identityType: 'AADHAAR',
  identityNumber: '',
  guardianName: '',
  guardianRelationship: '',
  guardianMobile: '',
  guardianEmail: '',
  guardianPan: '',
  guardianStreet: '',
  guardianCity: '',
  guardianState: '',
  guardianPinCode: '',
  guardianCountry: 'India',
};

const relationshipOptions = [
  { value: 'SPOUSE', label: 'Spouse' },
  { value: 'SON', label: 'Son' },
  { value: 'DAUGHTER', label: 'Daughter' },
  { value: 'MOTHER', label: 'Mother' },
  { value: 'FATHER', label: 'Father' },
  { value: 'SIBLING', label: 'Sibling' },
  { value: 'OTHER', label: 'Other' },
];

const identityTypes = [
  { value: 'AADHAAR', label: 'Aadhaar Card' },
  { value: 'PAN', label: 'PAN Card' },
  { value: 'PASSPORT', label: 'Passport' },
  { value: 'VOTER_ID', label: 'Voter ID' },
];

export function AddNomineeDialog() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isMinor, setIsMinor] = useState(false);
  const [sameAsNominee, setSameAsNominee] = useState(false);

  const { mutate: addNominee, isPending } = useAddNominee();
  const { validateAllocation, getRemainingAllocation } = useValidateNomineeAllocation();

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Check if nominee becomes minor when DOB changes
    if (field === 'dateOfBirth' && value) {
      const isNomineeMinor = nomineeService.isMinor(value);
      setIsMinor(isNomineeMinor);
    }
  };

  const handleSameAddressChange = (checked: boolean) => {
    setSameAsNominee(checked);
    if (checked) {
      setFormData(prev => ({
        ...prev,
        guardianStreet: prev.street,
        guardianCity: prev.city,
        guardianState: prev.state,
        guardianPinCode: prev.pinCode,
        guardianCountry: prev.country,
      }));
    }
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.name || !formData.dateOfBirth || !formData.relationship) {
      alert('Please fill in all required fields');
      return;
    }

    const allocationPercentage = parseInt(formData.allocationPercentage);
    if (isNaN(allocationPercentage) || allocationPercentage <= 0 || allocationPercentage > 100) {
      alert('Please enter a valid allocation percentage between 1-100');
      return;
    }

    if (!validateAllocation(allocationPercentage)) {
      const remaining = getRemainingAllocation();
      alert(`Total allocation cannot exceed 100%. Remaining allocation: ${remaining}%`);
      return;
    }

    // Prepare nominee details
    const nomineeDetails: NomineeDetails = {
      name: formData.name,
      dateOfBirth: formData.dateOfBirth,
      relationship: formData.relationship as
        | 'SPOUSE'
        | 'SON'
        | 'DAUGHTER'
        | 'MOTHER'
        | 'FATHER'
        | 'SIBLING'
        | 'OTHER',
      allocationPercentage,
      address: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        pinCode: formData.pinCode,
        country: formData.country,
      },
    };

    // Add contact details if not minor or if provided
    if (!isMinor || (formData.mobile && formData.email)) {
      nomineeDetails.contactDetails = {
        mobile: formData.mobile,
        email: formData.email,
      };
    }

    const identityDetails: IdentityDetails = {
      identityType: formData.identityType as 'AADHAAR' | 'PAN' | 'PASSPORT' | 'VOTER_ID',
      identityNumber: formData.identityNumber,
    };

    let guardianDetails: GuardianDetails | undefined;
    if (isMinor) {
      if (!formData.guardianName || !formData.guardianPan) {
        alert('Guardian details are required for minor nominees');
        return;
      }

      guardianDetails = {
        name: formData.guardianName,
        relationship: formData.guardianRelationship,
        contactDetails: {
          mobile: formData.guardianMobile,
          email: formData.guardianEmail,
        },
        panNumber: formData.guardianPan,
        address: {
          street: formData.guardianStreet,
          city: formData.guardianCity,
          state: formData.guardianState,
          pinCode: formData.guardianPinCode,
          country: formData.guardianCountry,
        },
      };
    }

    const request: AddNomineeRequest = {
      nomineeDetails,
      identityDetails,
      guardianDetails,
      documents: [
        {
          documentType: 'IDENTITY_PROOF',
          documentPath: `/documents/${formData.identityType.toLowerCase()}_${formData.identityNumber}.pdf`,
        },
      ],
    };

    if (guardianDetails) {
      request.documents.push({
        documentType: 'GUARDIAN_DOCUMENTS',
        documentPath: `/documents/guardian_pan_${formData.guardianPan}.pdf`,
      });
    }

    addNominee(request, {
      onSuccess: () => {
        setFormData(initialFormData);
        setIsMinor(false);
        setSameAsNominee(false);
        setOpen(false);
      },
    });
  };

  const remainingAllocation = getRemainingAllocation();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size='sm'
          variant='outline'
          className='h-9 rounded-md border-2 border-[var(--ef-secondary)] bg-transparent text-[var(--ef-secondary)] hover:bg-blue-50'
        >
          Add nominee
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-2xl rounded-2xl max-h-[90vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle className='text-slate-900'>Add nominee</DialogTitle>
          <DialogDescription className='text-sm text-slate-500'>
            Protect your hard-earned commissions by adding nominee.
            {remainingAllocation < 100 && (
              <span className='ml-2 text-blue-600'>
                Remaining allocation: {remainingAllocation}%
              </span>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-6 pt-2'>
          {/* Basic Nominee Details */}
          <div className='space-y-4'>
            <h3 className='font-medium text-slate-900'>Nominee Details</h3>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='nominee-name'>Nominee name *</Label>
                <Input
                  id='nominee-name'
                  placeholder='Enter nominee name'
                  value={formData.name}
                  onChange={e => handleInputChange('name', e.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='dob'>Date of birth *</Label>
                <Input
                  id='dob'
                  type='date'
                  value={formData.dateOfBirth}
                  onChange={e => handleInputChange('dateOfBirth', e.target.value)}
                />
                {isMinor && (
                  <p className='text-sm text-orange-600'>
                    ⚠️ Minor detected. Guardian details required.
                  </p>
                )}
              </div>

              <div className='space-y-2'>
                <Label>Relationship *</Label>
                <Select
                  value={formData.relationship}
                  onValueChange={value => handleInputChange('relationship', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select relationship' />
                  </SelectTrigger>
                  <SelectContent>
                    {relationshipOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className='space-y-2'>
                <Label htmlFor='allocation'>Allocation percentage *</Label>
                <Input
                  id='allocation'
                  type='number'
                  placeholder='e.g., 50'
                  min='1'
                  max='100'
                  value={formData.allocationPercentage}
                  onChange={e => handleInputChange('allocationPercentage', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className='space-y-4'>
            <h3 className='font-medium text-slate-900'>
              Contact Details {isMinor && '(Optional for minors)'}
            </h3>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='mobile'>Mobile number</Label>
                <Input
                  id='mobile'
                  placeholder='Enter mobile number'
                  value={formData.mobile}
                  onChange={e => handleInputChange('mobile', e.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='email'>Email address</Label>
                <Input
                  id='email'
                  type='email'
                  placeholder='Enter email address'
                  value={formData.email}
                  onChange={e => handleInputChange('email', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div className='space-y-4'>
            <h3 className='font-medium text-slate-900'>Address</h3>

            <div className='space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='street'>Street address *</Label>
                <Input
                  id='street'
                  placeholder='Enter street address'
                  value={formData.street}
                  onChange={e => handleInputChange('street', e.target.value)}
                />
              </div>

              <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                <div className='space-y-2'>
                  <Label htmlFor='city'>City *</Label>
                  <Input
                    id='city'
                    placeholder='Enter city'
                    value={formData.city}
                    onChange={e => handleInputChange('city', e.target.value)}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='state'>State *</Label>
                  <Input
                    id='state'
                    placeholder='Enter state'
                    value={formData.state}
                    onChange={e => handleInputChange('state', e.target.value)}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='pincode'>Pin code *</Label>
                  <Input
                    id='pincode'
                    placeholder='Enter pin code'
                    value={formData.pinCode}
                    onChange={e => handleInputChange('pinCode', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Identity Details */}
          <div className='space-y-4'>
            <h3 className='font-medium text-slate-900'>Identity Details</h3>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label>Identity type *</Label>
                <Select
                  value={formData.identityType}
                  onValueChange={value => handleInputChange('identityType', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {identityTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className='space-y-2'>
                <Label htmlFor='identity-number'>Identity number *</Label>
                <Input
                  id='identity-number'
                  placeholder='Enter identity number'
                  value={formData.identityNumber}
                  onChange={e => handleInputChange('identityNumber', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Guardian Details (for minors) */}
          {isMinor && (
            <div className='space-y-4 border-t pt-4'>
              <h3 className='font-medium text-slate-900'>Guardian Details</h3>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div className='space-y-2'>
                  <Label htmlFor='guardian-name'>Guardian name *</Label>
                  <Input
                    id='guardian-name'
                    placeholder='Enter guardian name'
                    value={formData.guardianName}
                    onChange={e => handleInputChange('guardianName', e.target.value)}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='guardian-relationship'>Relationship *</Label>
                  <Input
                    id='guardian-relationship'
                    placeholder='e.g., Father, Mother'
                    value={formData.guardianRelationship}
                    onChange={e => handleInputChange('guardianRelationship', e.target.value)}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='guardian-mobile'>Guardian mobile *</Label>
                  <Input
                    id='guardian-mobile'
                    placeholder='Enter guardian mobile'
                    value={formData.guardianMobile}
                    onChange={e => handleInputChange('guardianMobile', e.target.value)}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='guardian-email'>Guardian email *</Label>
                  <Input
                    id='guardian-email'
                    type='email'
                    placeholder='Enter guardian email'
                    value={formData.guardianEmail}
                    onChange={e => handleInputChange('guardianEmail', e.target.value)}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='guardian-pan'>Guardian PAN *</Label>
                  <Input
                    id='guardian-pan'
                    placeholder='Enter guardian PAN'
                    value={formData.guardianPan}
                    onChange={e => handleInputChange('guardianPan', e.target.value)}
                  />
                </div>
              </div>

              {/* Guardian Address */}
              <div className='space-y-4'>
                <div className='flex items-center space-x-2'>
                  <Checkbox
                    id='same-address'
                    checked={sameAsNominee}
                    onCheckedChange={handleSameAddressChange}
                  />
                  <Label htmlFor='same-address' className='text-sm'>
                    Same as nominee address
                  </Label>
                </div>

                <div className='space-y-4'>
                  <div className='space-y-2'>
                    <Label htmlFor='guardian-street'>Guardian street address *</Label>
                    <Input
                      id='guardian-street'
                      placeholder='Enter guardian street address'
                      value={formData.guardianStreet}
                      onChange={e => handleInputChange('guardianStreet', e.target.value)}
                      disabled={sameAsNominee}
                    />
                  </div>

                  <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                    <div className='space-y-2'>
                      <Label htmlFor='guardian-city'>Guardian city *</Label>
                      <Input
                        id='guardian-city'
                        placeholder='Enter city'
                        value={formData.guardianCity}
                        onChange={e => handleInputChange('guardianCity', e.target.value)}
                        disabled={sameAsNominee}
                      />
                    </div>

                    <div className='space-y-2'>
                      <Label htmlFor='guardian-state'>Guardian state *</Label>
                      <Input
                        id='guardian-state'
                        placeholder='Enter state'
                        value={formData.guardianState}
                        onChange={e => handleInputChange('guardianState', e.target.value)}
                        disabled={sameAsNominee}
                      />
                    </div>

                    <div className='space-y-2'>
                      <Label htmlFor='guardian-pincode'>Guardian pin code *</Label>
                      <Input
                        id='guardian-pincode'
                        placeholder='Enter pin code'
                        value={formData.guardianPinCode}
                        onChange={e => handleInputChange('guardianPinCode', e.target.value)}
                        disabled={sameAsNominee}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className='pt-4 border-t'>
            <Button
              className='w-full rounded-lg bg-[var(--ef-secondary)] text-white hover:opacity-90'
              onClick={handleSubmit}
              disabled={isPending}
            >
              {isPending ? 'Adding nominee...' : 'Add nominee'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
