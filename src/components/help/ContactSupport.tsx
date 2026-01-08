import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  Clock, 
  Send, 
  Upload, 
  X,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner'
import { SUPPORT_TOPICS, CONTACT_METHODS } from './constants';
import { submitSupportTicket, validateFileUpload, formatFileSize } from './utils';

const ContactSupport: React.FC = () => {
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    topic: '',
    priority: 'medium',
    email: '',
    name: ''
  });
  const [attachments, setAttachments] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const validFiles: File[] = [];
    
    files.forEach(file => {
      const validation = validateFileUpload(file);
      if (validation.isValid) {
        validFiles.push(file);
      } else {
        toast.error(`${file.name}: ${validation.error}`);
      }
    });
    
    setAttachments(prev => [...prev, ...validFiles]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const result = await submitSupportTicket({
        ...formData,
        attachments: attachments.map(file => ({
          name: file.name,
          size: file.size,
          type: file.type
        }))
      });

      if (result.success) {
        setSubmitted(true);
        setTicketId(result.ticketId || '');
        toast.success('Support ticket submitted successfully!');
      } else {
        toast.error(result.error || 'Failed to submit ticket');
      }
    } catch (error) {
      toast.error('An error occurred while submitting your ticket');
    } finally {
      setSubmitting(false);
    }
  };

  const getTopicInfo = (topicId: string) => {
    return SUPPORT_TOPICS.find(topic => topic.id === topicId);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Ticket Submitted Successfully!</h2>
              <p className="text-muted-foreground">
                We've received your support request and will get back to you soon.
              </p>
            </div>
            
            <div className="bg-muted rounded-lg p-4 mb-6">
              <p className="text-sm text-muted-foreground mb-1">Your ticket ID:</p>
              <p className="text-lg font-mono font-semibold">#{ticketId}</p>
            </div>
            
            <div className="space-y-4 text-sm text-muted-foreground">
              <p>📧 A confirmation email has been sent to {formData.email}</p>
              <p>⏱️ Expected response time: {getTopicInfo(formData.topic)?.estimatedResponse}</p>
              <p>🎫 You can track your ticket status in the Support Tickets section</p>
            </div>
            
            <div className="flex gap-3 mt-6">
              <Button onClick={() => {
                setSubmitted(false);
                setFormData({
                  subject: '',
                  description: '',
                  topic: '',
                  priority: 'medium',
                  email: '',
                  name: ''
                });
                setAttachments([]);
                setTicketId('');
              }}>
                Submit Another Ticket
              </Button>
              <Button variant="outline" onClick={() => window.location.href = '/help?section=tickets'}>
                View My Tickets
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="mb-2">Contact Support</h1>
        <p className="text-muted-foreground">
          Get help from our support team. We're here to assist you!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Methods */}
        <div className="lg:col-span-1">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Contact Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {CONTACT_METHODS.map((method) => {
                  const IconComponent = {
                    Ticket: MessageCircle,
                    MessageCircle,
                    Mail,
                    Phone
                  }[method.icon] || MessageCircle;

                  return (
                    <div key={method.id} className="p-3 border rounded-lg">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{method.name}</h4>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {method.responseTime}
                          </div>
                          <p className="text-xs text-muted-foreground">{method.available}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Support Topics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {SUPPORT_TOPICS.map((topic) => (
                  <div key={topic.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{topic.name}</h4>
                      <Badge 
                        variant={topic.priority === 'high' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {topic.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{topic.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Response: {topic.estimatedResponse}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Support Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Submit Support Ticket</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="topic">Topic *</Label>
                    <Select value={formData.topic} onValueChange={(value) => handleInputChange('topic', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        {SUPPORT_TOPICS.map(topic => (
                          <SelectItem key={topic.id} value={topic.id}>
                            {topic.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {formData.topic && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Expected response: {getTopicInfo(formData.topic)?.estimatedResponse}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    placeholder="Brief description of your issue"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Please provide detailed information about your issue..."
                    rows={6}
                    required
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Minimum 10 characters ({formData.description.length}/10)
                  </p>
                </div>

                {/* File Attachments */}
                <div>
                  <Label>Attachments (Optional)</Label>
                  <div className="mt-2">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                      accept=".jpg,.jpeg,.png,.gif,.pdf,.txt"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById('file-upload')?.click()}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Files
                    </Button>
                    <p className="text-sm text-muted-foreground mt-1">
                      Support: JPEG, PNG, GIF, PDF, TXT (max 10MB each)
                    </p>
                  </div>

                  {attachments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                          <div>
                            <span className="text-sm font-medium">{file.name}</span>
                            <span className="text-sm text-muted-foreground ml-2">
                              ({formatFileSize(file.size)})
                            </span>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeAttachment(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">Before submitting</h4>
                      <ul className="text-sm text-blue-800 mt-1 space-y-1">
                        <li>• Check our FAQ and documentation for quick answers</li>
                        <li>• Include steps to reproduce the issue</li>
                        <li>• Mention your browser and operating system if relevant</li>
                        <li>• Attach screenshots if they help explain the problem</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Button type="submit" disabled={submitting} className="w-full">
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Submit Support Ticket
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContactSupport;