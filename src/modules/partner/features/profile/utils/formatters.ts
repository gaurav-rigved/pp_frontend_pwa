export const formatDate = (dateString: string, formatStr: string = 'dd MMM yyyy'): string => {
  try {
    const date = new Date(dateString);
    // Simple formatting without external library
    const day = date.getDate().toString().padStart(2, '0');
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    if (formatStr === 'dd MMM yyyy') {
      return `${day} ${month} ${year}`;
    }

    return date.toLocaleDateString();
  } catch {
    return 'Invalid Date';
  }
};

export const formatAddress = (address: {
  street?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  country?: string;
}): string => {
  const parts = [
    address.street,
    address.city,
    address.state,
    address.pinCode,
    address.country,
  ].filter(Boolean);

  return parts.join(', ');
};

export const getInitials = (firstName: string, lastName: string): string => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};

export const formatPhoneNumber = (phone: string): string => {
  // Add any phone formatting logic if needed
  return phone;
};

export const formatAccountNumber = (accountNumber: string): string => {
  // Already masked in the API response
  return accountNumber;
};

export const safeDisplayValue = (value: string | number | null | undefined | unknown): string => {
  // Handle null, undefined, NaN, empty strings, and other falsy values
  if (value === null || value === undefined || value === '' || 
      (typeof value === 'number' && isNaN(value)) ||
      (typeof value === 'string' && value.trim() === '')) {
    return '-';
  }
  
  // Convert to string and trim
  const stringValue = String(value).trim();
  
  // Check if the string value is any of the unwanted values
  if (stringValue === 'null' || stringValue === 'undefined' || 
      stringValue === 'NaN' || stringValue === '') {
    return '-';
  }
  
  return stringValue;
};
