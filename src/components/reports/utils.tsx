import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

// Utility functions for reports
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const calculateChange = (current: number, previous: number): string => {
  return ((current - previous) / previous * 100).toFixed(1);
};

export const getChangeColor = (change: number, isExpense: boolean = false): string => {
  // For expenses, increase is bad (red), decrease is good (green)
  // For revenue, increase is good (green), decrease is bad (red)
  if (isExpense) {
    return change >= 0 ? 'text-red-600' : 'text-green-600';
  }
  return change >= 0 ? 'text-green-600' : 'text-red-600';
};

export const getChangeIcon = (change: number) => {
  return change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />;
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'filed':
    case 'verified':
    case 'active': return 'text-green-600';
    case 'due':
    case 'pending': return 'text-orange-600';
    case 'overdue': return 'text-red-600';
    default: return 'text-gray-600';
  }
};

export const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case 'filed':
    case 'verified':
    case 'active': return 'default';
    case 'due':
    case 'pending': return 'secondary';
    case 'overdue': return 'destructive';
    default: return 'outline';
  }
};

export const filterReportsBySearch = (reports: any[], searchTerm: string) => {
  return reports.filter(report =>
    report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

export const groupReportsByCategory = (reports: any[]) => {
  return reports.reduce((groups, report) => {
    const category = report.category || 'Other';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(report);
    return groups;
  }, {});
};

export const exportReportData = (data: any[], filename: string, format: 'csv' | 'pdf' | 'excel' = 'csv') => {
  // Mock export functionality
  console.log(`Exporting ${filename} as ${format}`, data);
  // In a real implementation, this would handle actual file export
};

export const validateReportConfig = (config: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!config.name || config.name.trim().length === 0) {
    errors.push('Report name is required');
  }
  
  if (!config.fields || config.fields.length === 0) {
    errors.push('At least one field must be selected');
  }
  
  if (!config.category) {
    errors.push('Category is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const generateReportPreview = (config: any) => {
  // Mock preview generation
  return {
    columns: config.fields || [],
    rows: [
      { id: 1, customer: 'Sample Customer', amount: 1000, date: '2024-01-15' },
      { id: 2, customer: 'Another Customer', amount: 1500, date: '2024-01-16' }
    ]
  };
};