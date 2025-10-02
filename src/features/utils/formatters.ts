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
