export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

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

export const generateAdjustmentNumber = () => {
  return `ADJ-${Date.now().toString().slice(-6)}`;
};

export const generateSKU = (category: string) => {
  const prefix = category ? category.slice(0, 3).toUpperCase() : 'PRD';
  const timestamp = Date.now().toString().slice(-6);
  return `${prefix}-${timestamp}`;
};

export const calculateMargin = (costPrice: number, sellingPrice: number) => {
  if (costPrice > 0 && sellingPrice > 0) {
    return ((sellingPrice - costPrice) / sellingPrice * 100).toFixed(2);
  }
  return '0.00';
};

export const calculateMarkup = (costPrice: number, sellingPrice: number) => {
  if (costPrice > 0) {
    return (((sellingPrice - costPrice) / costPrice) * 100).toFixed(2);
  }
  return '0.00';
};