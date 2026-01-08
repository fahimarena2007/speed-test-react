import { toast } from 'sonner';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateURL = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

export const validateTaxId = (taxId: string, country: string): boolean => {
  switch (country) {
    case 'US':
      // US EIN format: XX-XXXXXXX
      return /^\d{2}-\d{7}$/.test(taxId);
    case 'GB':
      // UK VAT format: GB XXX XXXX XX
      return /^GB\s?\d{3}\s?\d{4}\s?\d{2}$/.test(taxId);
    case 'CA':
      // Canadian BN format: XXXXXXXXX RT XXXX
      return /^\d{9}\s?RT\s?\d{4}$/.test(taxId);
    default:
      return taxId.length > 0;
  }
};

export const formatCurrency = (amount: number, currency: string, format: string): string => {
  const currencySymbols: { [key: string]: string } = {
    'USD': '$',
    'EUR': '€',
    'GBP': '£',
    'CAD': 'C$',
    'AUD': 'A$',
    'JPY': '¥',
    'CHF': 'CHF',
    'CNY': '¥'
  };

  const symbol = currencySymbols[currency] || currency;
  
  let formattedAmount: string;
  
  switch (format) {
    case '1.234,56':
      formattedAmount = amount.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      break;
    case '1 234,56':
      formattedAmount = amount.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      break;
    case '1\'234.56':
      formattedAmount = amount.toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      break;
    default: // '1,234.56'
      formattedAmount = amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  
  return `${symbol}${formattedAmount}`;
};

export const formatDate = (date: Date | string, format: string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const day = dateObj.getDate().toString().padStart(2, '0');
  const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
  const year = dateObj.getFullYear().toString();
  
  switch (format) {
    case 'DD/MM/YYYY':
      return `${day}/${month}/${year}`;
    case 'YYYY-MM-DD':
      return `${year}-${month}-${day}`;
    case 'DD.MM.YYYY':
      return `${day}.${month}.${year}`;
    case 'DD-MM-YYYY':
      return `${day}-${month}-${year}`;
    default: // 'MM/DD/YYYY'
      return `${month}/${day}/${year}`;
  }
};

export const generateInvoiceNumber = (
  scheme: string,
  prefix: string,
  nextNumber: number,
  date?: Date
): string => {
  const now = date || new Date();
  const year = now.getFullYear().toString();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  
  switch (scheme) {
    case 'yearly':
      return `${prefix}${year}${nextNumber.toString().padStart(3, '0')}`;
    case 'monthly':
      return `${prefix}${year}${month}${nextNumber.toString().padStart(3, '0')}`;
    case 'custom':
      return `${prefix}${nextNumber}`;
    default: // 'sequential'
      return `${prefix}${nextNumber}`;
  }
};

export const validateSettings = (category: string, settings: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  switch (category) {
    case 'company':
      if (!settings.name?.trim()) {
        errors.push('Company name is required');
      }
      if (settings.email && !validateEmail(settings.email)) {
        errors.push('Invalid email address');
      }
      if (settings.website && !validateURL(settings.website)) {
        errors.push('Invalid website URL');
      }
      if (settings.phone && !validatePhoneNumber(settings.phone)) {
        errors.push('Invalid phone number format');
      }
      if (settings.taxId && !validateTaxId(settings.taxId, settings.address?.country || 'US')) {
        errors.push('Invalid tax ID format');
      }
      break;
      
    case 'financial':
      if (settings.defaultTaxRate < 0 || settings.defaultTaxRate > 100) {
        errors.push('Tax rate must be between 0 and 100');
      }
      break;
      
    case 'invoicing':
      if (!settings.invoicePrefix?.trim()) {
        errors.push('Invoice prefix is required');
      }
      if (!settings.estimatePrefix?.trim()) {
        errors.push('Estimate prefix is required');
      }
      if (settings.nextInvoiceNumber < 1) {
        errors.push('Next invoice number must be at least 1');
      }
      if (settings.nextEstimateNumber < 1) {
        errors.push('Next estimate number must be at least 1');
      }
      break;
      
    case 'users':
      if (settings.sessionTimeout < 0) {
        errors.push('Session timeout cannot be negative');
      }
      if (settings.auditRetention < 0) {
        errors.push('Audit retention cannot be negative');
      }
      break;
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const exportSettings = (settings: any, format: 'json' | 'csv' = 'json'): string => {
  if (format === 'json') {
    return JSON.stringify(settings, null, 2);
  }
  
  // CSV export - flatten the settings object
  const flattenObject = (obj: any, prefix: string = ''): any => {
    const flattened: any = {};
    
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const newKey = prefix ? `${prefix}.${key}` : key;
        
        if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
          Object.assign(flattened, flattenObject(obj[key], newKey));
        } else {
          flattened[newKey] = obj[key];
        }
      }
    }
    
    return flattened;
  };
  
  const flattened = flattenObject(settings);
  const headers = Object.keys(flattened);
  const values = Object.values(flattened);
  
  return `${headers.join(',')}\n${values.map(v => `"${v}"`).join(',')}`;
};

export const importSettings = (data: string, format: 'json' | 'csv' = 'json'): any => {
  try {
    if (format === 'json') {
      return JSON.parse(data);
    }
    
    // CSV import - unflatten the data
    const lines = data.split('\n');
    const headers = lines[0].split(',');
    const values = lines[1].split(',').map(v => v.replace(/"/g, ''));
    
    const flattened: any = {};
    headers.forEach((header, index) => {
      flattened[header] = values[index];
    });
    
    // Unflatten the object
    const unflatten = (obj: any): any => {
      const result: any = {};
      
      for (const key in obj) {
        const keys = key.split('.');
        let current = result;
        
        for (let i = 0; i < keys.length - 1; i++) {
          if (!current[keys[i]]) {
            current[keys[i]] = {};
          }
          current = current[keys[i]];
        }
        
        current[keys[keys.length - 1]] = obj[key];
      }
      
      return result;
    };
    
    return unflatten(flattened);
  } catch (error) {
    throw new Error('Invalid settings format');
  }
};

export const resetToDefaults = (category: string, defaultSettings: any): any => {
  return JSON.parse(JSON.stringify(defaultSettings[category]));
};

export const testEmailConfiguration = async (config: any): Promise<boolean> => {
  // Mock email test - in real application, this would send a test email
  return new Promise((resolve) => {
    setTimeout(() => {
      const isValid = config.host && config.port && config.username && config.password;
      resolve(isValid);
    }, 2000);
  });
};

export const testIntegration = async (service: string, config: any): Promise<boolean> => {
  // Mock integration test - in real application, this would test the API connection
  return new Promise((resolve) => {
    setTimeout(() => {
      const hasRequiredFields = Object.values(config).every(value => value);
      resolve(hasRequiredFields);
    }, 1500);
  });
};

export const calculateStorageUsage = (): { used: number; total: number; percentage: number } => {
  // Mock storage calculation - in real application, this would get actual usage
  const used = Math.floor(Math.random() * 8000) + 1000; // 1GB - 9GB
  const total = 10000; // 10GB
  const percentage = (used / total) * 100;
  
  return { used, total, percentage };
};

export const formatFileSize = (bytes: number): string => {
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  if (bytes === 0) return '0 Bytes';
  
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
};

export const createBackup = async (): Promise<{ success: boolean; filename?: string; error?: string }> => {
  // Mock backup creation
  return new Promise((resolve) => {
    setTimeout(() => {
      const success = Math.random() > 0.1; // 90% success rate
      if (success) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        resolve({
          success: true,
          filename: `backup_${timestamp}.json`
        });
      } else {
        resolve({
          success: false,
          error: 'Failed to create backup. Please try again.'
        });
      }
    }, 3000);
  });
};

export const restoreBackup = async (file: File): Promise<{ success: boolean; error?: string }> => {
  // Mock backup restoration
  return new Promise((resolve) => {
    setTimeout(() => {
      const success = file.name.includes('backup') && file.type === 'application/json';
      resolve({
        success,
        error: success ? undefined : 'Invalid backup file format'
      });
    }, 2000);
  });
};

export const sanitizeHtml = (html: string): string => {
  // Basic HTML sanitization - in real app, use a proper sanitization library
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '');
};

export const validateJSON = (jsonString: string): { isValid: boolean; error?: string } => {
  try {
    JSON.parse(jsonString);
    return { isValid: true };
  } catch (error) {
    return {
      isValid: false,
      error: error instanceof Error ? error.message : 'Invalid JSON format'
    };
  }
};

export const generateApiKey = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = 'ak_';
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const maskApiKey = (apiKey: string): string => {
  if (!apiKey || apiKey.length < 8) return apiKey;
  const visible = apiKey.slice(0, 8);
  const masked = '*'.repeat(apiKey.length - 8);
  return visible + masked;
};

export const copyToClipboard = async (text: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  } catch (error) {
    toast.error('Failed to copy to clipboard');
  }
};

export const downloadFile = (content: string, filename: string, contentType: string = 'application/json'): void => {
  const blob = new Blob([content], { type: contentType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};