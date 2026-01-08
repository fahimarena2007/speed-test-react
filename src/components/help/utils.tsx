import { toast } from 'sonner';

export const searchContent = (query: string, content: any[]): any[] => {
  if (!query.trim()) return content;
  
  const searchTerm = query.toLowerCase();
  
  return content.filter(item => {
    // Search in title/question
    if (item.title?.toLowerCase().includes(searchTerm)) return true;
    if (item.question?.toLowerCase().includes(searchTerm)) return true;
    
    // Search in description/answer
    if (item.description?.toLowerCase().includes(searchTerm)) return true;
    if (item.answer?.toLowerCase().includes(searchTerm)) return true;
    
    // Search in tags
    if (item.tags?.some((tag: string) => tag.toLowerCase().includes(searchTerm))) return true;
    
    // Search in steps
    if (item.steps?.some((step: string) => step.toLowerCase().includes(searchTerm))) return true;
    
    return false;
  });
};

export const filterByCategory = (content: any[], category: string): any[] => {
  if (!category || category === 'all') return content;
  return content.filter(item => item.category === category);
};

export const sortContent = (content: any[], sortBy: string): any[] => {
  const sorted = [...content];
  
  switch (sortBy) {
    case 'popularity':
      return sorted.sort((a, b) => (b.popularity || b.views || 0) - (a.popularity || a.views || 0));
    case 'recent':
      return sorted.sort((a, b) => {
        const dateA = new Date(a.lastUpdated || a.releaseDate || 0);
        const dateB = new Date(b.lastUpdated || b.releaseDate || 0);
        return dateB.getTime() - dateA.getTime();
      });
    case 'title':
      return sorted.sort((a, b) => {
        const titleA = a.title || a.question || a.name || '';
        const titleB = b.title || b.question || b.name || '';
        return titleA.localeCompare(titleB);
      });
    case 'difficulty':
      const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
      return sorted.sort((a, b) => {
        const levelA = difficultyOrder[a.difficulty as keyof typeof difficultyOrder] || 0;
        const levelB = difficultyOrder[b.difficulty as keyof typeof difficultyOrder] || 0;
        return levelA - levelB;
      });
    default:
      return sorted;
  }
};

export const generateTicketId = (): string => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substr(2, 4).toUpperCase();
  return `TICK-${timestamp}-${random}`;
};

export const formatTicketId = (id: string): string => {
  return `#${id}`;
};

export const calculateResponseTime = (createdAt: string, respondedAt: string): string => {
  const created = new Date(createdAt);
  const responded = new Date(respondedAt);
  const diffMs = responded.getTime() - created.getTime();
  
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

export const getTicketPriority = (topic: string, urgency?: string): string => {
  const urgentTopics = ['technical', 'billing'];
  const mediumTopics = ['training', 'integration', 'data'];
  
  if (urgency === 'urgent' || urgentTopics.includes(topic)) {
    return 'high';
  }
  
  if (mediumTopics.includes(topic)) {
    return 'medium';
  }
  
  return 'low';
};

export const getEstimatedResponseTime = (priority: string): string => {
  switch (priority) {
    case 'urgent':
      return '1-2 hours';
    case 'high':
      return '2-4 hours';
    case 'medium':
      return '4-8 hours';
    case 'low':
      return '1-2 days';
    default:
      return '4-8 hours';
  }
};

export const validateSupportForm = (data: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!data.subject?.trim()) {
    errors.push('Subject is required');
  }
  
  if (!data.description?.trim()) {
    errors.push('Description is required');
  }
  
  if (data.description?.length < 10) {
    errors.push('Description must be at least 10 characters long');
  }
  
  if (!data.topic) {
    errors.push('Please select a topic');
  }
  
  if (!data.email?.trim()) {
    errors.push('Email is required');
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (data.email && !emailRegex.test(data.email)) {
    errors.push('Please enter a valid email address');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const submitSupportTicket = async (ticketData: any): Promise<{ success: boolean; ticketId?: string; error?: string }> => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const validation = validateSupportForm(ticketData);
      
      if (!validation.isValid) {
        resolve({
          success: false,
          error: validation.errors.join(', ')
        });
        return;
      }
      
      // Mock successful ticket creation
      const ticketId = generateTicketId();
      resolve({
        success: true,
        ticketId
      });
    }, 1500);
  });
};

export const getSystemHealthScore = (services: any[]): number => {
  if (!services.length) return 100;
  
  const scores = services.map(service => {
    switch (service.status) {
      case 'operational':
        return 100;
      case 'degraded':
        return 75;
      case 'maintenance':
        return 50;
      case 'outage':
        return 0;
      default:
        return 100;
    }
  });
  
  return Math.round(scores.reduce((sum, score) => sum + score, 0 as number) / scores.length);
};

export const getSystemStatusColor = (status: string): string => {
  switch (status) {
    case 'operational':
      return 'text-green-600';
    case 'degraded':
      return 'text-yellow-600';
    case 'maintenance':
      return 'text-blue-600';
    case 'outage':
      return 'text-red-600';
    default:
      return 'text-gray-600';
  }
};

export const getSystemStatusIcon = (status: string): string => {
  switch (status) {
    case 'operational':
      return 'CheckCircle';
    case 'degraded':
      return 'AlertTriangle';
    case 'maintenance':
      return 'Settings';
    case 'outage':
      return 'XCircle';
    default:
      return 'Circle';
  }
};

export const formatUptime = (uptime: string): { percentage: number; color: string } => {
  const percentage = parseFloat(uptime.replace('%', ''));
  
  let color = 'text-green-600';
  if (percentage < 99) color = 'text-yellow-600';
  if (percentage < 95) color = 'text-red-600';
  
  return { percentage, color };
};

export const highlightSearchTerm = (text: string, searchTerm: string): string => {
  if (!searchTerm.trim()) return text;
  
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<mark class="bg-yellow-200">$1</mark>');
};

export const trackHelpfulVote = async (articleId: string, isHelpful: boolean): Promise<void> => {
  // Mock API call to track helpful votes
  return new Promise((resolve) => {
    setTimeout(() => {
      toast.success(isHelpful ? 'Thanks for your feedback!' : 'Feedback recorded');
      resolve();
    }, 500);
  });
};

export const exportSupportData = (tickets: any[], format: string = 'csv'): string => {
  if (format === 'json') {
    return JSON.stringify(tickets, null, 2);
  }
  
  // CSV export
  const headers = ['Ticket ID', 'Subject', 'Status', 'Priority', 'Topic', 'Created', 'Last Updated'];
  const rows = tickets.map(ticket => [
    ticket.id,
    ticket.subject,
    ticket.status,
    ticket.priority,
    ticket.topic,
    ticket.createdAt,
    ticket.updatedAt
  ]);
  
  return [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell || ''}"`).join(','))
  ].join('\n');
};

export const generateSupportReport = (tickets: any[]): any => {
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.status === 'open').length;
  const resolvedTickets = tickets.filter(t => t.status === 'resolved').length;
  const averageResponseTime = tickets
    .filter(t => t.firstResponseAt)
    .reduce((sum, t) => {
      const responseTime = new Date(t.firstResponseAt).getTime() - new Date(t.createdAt).getTime();
      return sum + responseTime;
    }, 0) / tickets.filter(t => t.firstResponseAt).length || 0;
  
  const ticketsByTopic = tickets.reduce((acc, ticket) => {
    acc[ticket.topic] = (acc[ticket.topic] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });
  
  const satisfactionScore = tickets
    .filter(t => t.satisfactionRating)
    .reduce((sum, t) => sum + t.satisfactionRating, 0) / tickets.filter(t => t.satisfactionRating).length || 0;
  
  return {
    totalTickets,
    openTickets,
    resolvedTickets,
    resolutionRate: totalTickets > 0 ? (resolvedTickets / totalTickets) * 100 : 0,
    averageResponseTime: Math.round(averageResponseTime / (1000 * 60 * 60)), // hours
    ticketsByTopic,
    satisfactionScore: Math.round(satisfactionScore * 10) / 10
  };
};

export const sendChatMessage = async (message: string): Promise<{ success: boolean; response?: string; error?: string }> => {
  // Mock chat bot responses
  const responses = [
    "Thanks for reaching out! I'm here to help. Can you provide more details about your issue?",
    "I understand your concern. Let me connect you with a human agent who can assist you better.",
    "Have you tried checking our FAQ section? It might have the answer you're looking for.",
    "I'll need to escalate this to our technical team. Please expect a response within 2-4 hours.",
    "That's a great question! Let me search our knowledge base for the most up-to-date information."
  ];
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      resolve({
        success: true,
        response: randomResponse
      });
    }, 1000 + Math.random() * 2000); // 1-3 second delay
  });
};

export const formatFileSize = (bytes: number): string => {
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  if (bytes === 0) return '0 Bytes';
  
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
};

export const validateFileUpload = (file: File): { isValid: boolean; error?: string } => {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];
  
  if (file.size > maxSize) {
    return {
      isValid: false,
      error: 'File size must be less than 10MB'
    };
  }
  
  if (!allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      error: 'File type not supported. Please use JPEG, PNG, GIF, PDF, or TXT files.'
    };
  }
  
  return { isValid: true };
};

export const getRelatedArticles = (currentArticle: any, allArticles: any[], limit: number = 3): any[] => {
  // Find articles in the same category or with similar tags
  const related = allArticles.filter(article => {
    if (article.id === currentArticle.id) return false;
    
    // Same category
    if (article.category === currentArticle.category) return true;
    
    // Similar tags
    if (currentArticle.tags && article.tags) {
      const commonTags = currentArticle.tags.filter((tag: string) => 
        article.tags.includes(tag)
      );
      return commonTags.length > 0;
    }
    
    return false;
  });
  
  // Sort by popularity and return top results
  return related
    .sort((a, b) => (b.views || b.popularity || 0) - (a.views || a.popularity || 0))
    .slice(0, limit);
};

export const downloadFile = (content: string, filename: string, contentType: string = 'text/plain'): void => {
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