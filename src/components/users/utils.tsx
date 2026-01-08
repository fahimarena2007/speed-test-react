export const formatDate = (dateString: string | null) => {
  if (!dateString) return 'Never';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const formatDateTime = (dateString: string | null) => {
  if (!dateString) return 'Never';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const generateUserId = () => {
  return `USR-${Date.now().toString().slice(-6)}`;
};

export const generateRoleId = () => {
  return `ROLE-${Date.now().toString().slice(-6)}`;
};

export const generateInvitationCode = () => {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
};

export const getUserStatusColor = (status: string) => {
  const colors = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    suspended: 'bg-red-100 text-red-800',
    pending: 'bg-yellow-100 text-yellow-800',
    locked: 'bg-orange-100 text-orange-800'
  };
  return colors[status as keyof typeof colors] || colors.inactive;
};

export const getRoleTypeColor = (type: string) => {
  const colors = {
    system: 'bg-blue-100 text-blue-800',
    custom: 'bg-purple-100 text-purple-800',
    department: 'bg-green-100 text-green-800',
    project: 'bg-orange-100 text-orange-800'
  };
  return colors[type as keyof typeof colors] || colors.custom;
};

export const getAccessLevelColor = (level: string) => {
  const colors = {
    full: 'bg-green-100 text-green-800',
    read_write: 'bg-blue-100 text-blue-800',
    read_only: 'bg-yellow-100 text-yellow-800',
    no_access: 'bg-red-100 text-red-800'
  };
  return colors[level as keyof typeof colors] || colors.no_access;
};

export const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string, policy: string = 'medium') => {
  const policies = {
    weak: {
      minLength: 6,
      requireUppercase: false,
      requireLowercase: false,
      requireNumbers: false,
      requireSymbols: false
    },
    medium: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: false,
      requireSymbols: false
    },
    strong: {
      minLength: 12,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSymbols: true
    },
    very_strong: {
      minLength: 16,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSymbols: true
    }
  };

  const requirements = policies[policy as keyof typeof policies] || policies.medium;
  const errors: string[] = [];

  if (password.length < requirements.minLength) {
    errors.push(`Password must be at least ${requirements.minLength} characters long`);
  }

  if (requirements.requireUppercase && !/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (requirements.requireLowercase && !/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (requirements.requireNumbers && !/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  if (requirements.requireSymbols && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const calculatePasswordStrength = (password: string) => {
  let score = 0;
  
  // Length
  if (password.length >= 8) score += 20;
  if (password.length >= 12) score += 10;
  if (password.length >= 16) score += 10;
  
  // Character variety
  if (/[a-z]/.test(password)) score += 10;
  if (/[A-Z]/.test(password)) score += 10;
  if (/\d/.test(password)) score += 10;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 15;
  
  // Patterns
  if (!/(.)\1{2,}/.test(password)) score += 10; // No repeated characters
  if (!/123|abc|qwe|password|admin/i.test(password)) score += 5; // No common patterns
  
  return Math.min(100, score);
};

export const getPasswordStrengthLabel = (strength: number) => {
  if (strength < 30) return { label: 'Weak', color: 'text-red-600' };
  if (strength < 60) return { label: 'Fair', color: 'text-orange-600' };
  if (strength < 80) return { label: 'Good', color: 'text-yellow-600' };
  return { label: 'Strong', color: 'text-green-600' };
};

export const checkPermission = (userPermissions: any, module: string, action: string) => {
  if (!userPermissions || !userPermissions[module]) return false;
  return userPermissions[module].includes(action) || userPermissions[module].includes('full');
};

export const hasAnyPermission = (userPermissions: any, module: string, actions: string[]) => {
  return actions.some(action => checkPermission(userPermissions, module, action));
};

export const isExpired = (expiryDate: string | null) => {
  if (!expiryDate) return false;
  return new Date(expiryDate) < new Date();
};

export const getDaysUntilExpiry = (expiryDate: string | null) => {
  if (!expiryDate) return null;
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const formatLastLogin = (lastLogin: string | null) => {
  if (!lastLogin) return 'Never logged in';
  
  const now = new Date();
  const loginDate = new Date(lastLogin);
  const diffInHours = Math.floor((now.getTime() - loginDate.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  
  return formatDateTime(lastLogin);
};

export const generateSecurePassword = (length: number = 12) => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  const allChars = lowercase + uppercase + numbers + symbols;
  let password = '';
  
  // Ensure at least one character from each category
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  
  // Fill the rest randomly
  for (let i = 4; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
};

export const maskEmail = (email: string) => {
  if (!email || !email.includes('@')) return email;
  
  const [username, domain] = email.split('@');
  if (username.length <= 2) return email;
  
  const masked = username[0] + '*'.repeat(username.length - 2) + username[username.length - 1];
  return `${masked}@${domain}`;
};

export const maskPhone = (phone: string) => {
  if (!phone || phone.length < 4) return phone;
  
  const visible = phone.slice(-4);
  const masked = '*'.repeat(phone.length - 4);
  return masked + visible;
};

export const getInitials = (firstName: string, lastName: string) => {
  const first = firstName ? firstName.charAt(0).toUpperCase() : '';
  const last = lastName ? lastName.charAt(0).toUpperCase() : '';
  return first + last;
};

export const getFullName = (firstName: string, lastName: string, middleName?: string) => {
  const parts = [firstName, middleName, lastName].filter(Boolean);
  return parts.join(' ');
};

export const validateUsername = (username: string) => {
  const errors: string[] = [];
  
  if (!username) {
    errors.push('Username is required');
    return { isValid: false, errors };
  }
  
  if (username.length < 3) {
    errors.push('Username must be at least 3 characters long');
  }
  
  if (username.length > 30) {
    errors.push('Username cannot exceed 30 characters');
  }
  
  if (!/^[a-zA-Z0-9._-]+$/.test(username)) {
    errors.push('Username can only contain letters, numbers, dots, hyphens, and underscores');
  }
  
  if (/^[._-]/.test(username) || /[._-]$/.test(username)) {
    errors.push('Username cannot start or end with special characters');
  }
  
  if (/[._-]{2,}/.test(username)) {
    errors.push('Username cannot contain consecutive special characters');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const generateUsername = (firstName: string, lastName: string) => {
  const base = (firstName.toLowerCase() + lastName.toLowerCase()).replace(/[^a-z]/g, '');
  const random = Math.floor(Math.random() * 1000);
  return base + random;
};

export const sortUsers = (users: any[], sortBy: string, sortOrder: 'asc' | 'desc') => {
  return [...users].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Handle nested properties
    if (sortBy.includes('.')) {
      const keys = sortBy.split('.');
      aValue = keys.reduce((obj, key) => obj?.[key], a);
      bValue = keys.reduce((obj, key) => obj?.[key], b);
    }
    
    // Handle different data types
    if (aValue === null || aValue === undefined) aValue = '';
    if (bValue === null || bValue === undefined) bValue = '';
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });
};

export const exportUsers = (users: any[], format: 'csv' | 'json' = 'csv') => {
  if (format === 'json') {
    return JSON.stringify(users, null, 2);
  }
  
  // CSV export
  const headers = [
    'User ID',
    'Username', 
    'Email',
    'First Name',
    'Last Name',
    'Department',
    'Role',
    'Status',
    'Last Login',
    'Created At'
  ];
  
  const rows = users.map(user => [
    user.userId,
    user.username,
    user.email,
    user.firstName,
    user.lastName,
    user.department,
    user.roleName,
    user.status,
    formatDateTime(user.lastLogin),
    formatDateTime(user.createdAt)
  ]);
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(field => `"${field || ''}"`).join(','))
  ].join('\n');
  
  return csvContent;
};

export const isValidIPAddress = (ip: string) => {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  const ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4})$/;
  
  return ipv4Regex.test(ip) || ipv6Regex.test(ip);
};

export const parseCSVUsers = (csvContent: string) => {
  const lines = csvContent.split('\n');
  const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim());
  
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.replace(/"/g, '').trim());
    const user: any = {};
    
    headers.forEach((header, index) => {
      user[header.toLowerCase().replace(/\s+/g, '_')] = values[index] || '';
    });
    
    return user;
  }).filter(user => user.email); // Filter out empty rows
};