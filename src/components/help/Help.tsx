import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Search, 
  BookOpen, 
  HelpCircle, 
  Play, 
  MessageCircle, 
  Ticket, 
  Activity, 
  Keyboard, 
  GitBranch,
  ArrowRight,
  Star,
  Clock,
  TrendingUp,
  Users,
  Phone,
  Mail,
  Zap,
  DollarSign,
  ShoppingCart,
  CreditCard,
  Package,
  FolderOpen,
  BarChart3,
  Settings,
  Shield,
  PlayCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { 
  HELP_CATEGORIES, 
  FAQ_ITEMS, 
  TUTORIALS, 
  HELP_SECTIONS,
  POPULAR_ARTICLES,
  SEARCH_SUGGESTIONS,
  CONTACT_METHODS
} from './constants';
import { searchContent, filterByCategory, sortContent, highlightSearchTerm } from './utils';

// Import section components
import Documentation from './Documentation';
import FAQ from './FAQ';
import Tutorials from './Tutorials';
import SupportTickets from './SupportTickets';
import ContactSupport from './ContactSupport';
import SystemStatus from './SystemStatus';
import KeyboardShortcuts from './KeyboardShortcuts';
import ReleaseNotes from './ReleaseNotes';

const Help: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeSection, setActiveSection] = useState(searchParams.get('section') || 'overview');

  useEffect(() => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      // Simulate search delay
      const searchTimeout = setTimeout(() => {
        // Search across all content types
        const faqResults = searchContent(searchQuery, FAQ_ITEMS).map(item => ({
          ...item,
          type: 'faq',
          relevance: calculateRelevance(searchQuery, item.question + ' ' + item.answer)
        }));
        
        const tutorialResults = searchContent(searchQuery, TUTORIALS).map(item => ({
          ...item,
          type: 'tutorial',
          relevance: calculateRelevance(searchQuery, item.title + ' ' + item.description)
        }));
        
        const articleResults = searchContent(searchQuery, POPULAR_ARTICLES).map(item => ({
          ...item,
          type: 'article',
          relevance: calculateRelevance(searchQuery, item.title)
        }));
        
        const allResults = [...faqResults, ...tutorialResults, ...articleResults]
          .sort((a, b) => b.relevance - a.relevance)
          .slice(0, 10);
        
        setSearchResults(allResults);
        setIsSearching(false);
      }, 300);
      
      return () => clearTimeout(searchTimeout);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchQuery]);

  const calculateRelevance = (query: string, content: string): number => {
    const queryLower = query.toLowerCase();
    const contentLower = content.toLowerCase();
    
    // Exact match gets highest score
    if (contentLower.includes(queryLower)) {
      return 100;
    }
    
    // Word matches
    const queryWords = queryLower.split(' ');
    const contentWords = contentLower.split(' ');
    const matches = queryWords.filter(word => 
      contentWords.some(contentWord => contentWord.includes(word))
    );
    
    return (matches.length / queryWords.length) * 80;
  };

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    setSearchParams({ section });
  };

  const handleSearchResultClick = (result: any) => {
    switch (result.type) {
      case 'faq':
        handleSectionChange('faq');
        break;
      case 'tutorial':
        handleSectionChange('tutorials');
        break;
      case 'article':
        handleSectionChange('documentation');
        break;
    }
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'faq':
        return <HelpCircle className="w-4 h-4" />;
      case 'tutorial':
        return <Play className="w-4 h-4" />;
      case 'article':
        return <BookOpen className="w-4 h-4" />;
      default:
        return <Search className="w-4 h-4" />;
    }
  };

  const getResultTypeLabel = (type: string) => {
    switch (type) {
      case 'faq':
        return 'FAQ';
      case 'tutorial':
        return 'Tutorial';
      case 'article':
        return 'Article';
      default:
        return 'Content';
    }
  };

  if (activeSection !== 'overview') {
    return (
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => handleSectionChange('overview')} className="mb-4">
            ← Back to Help Center
          </Button>
        </div>
        
        {activeSection === 'documentation' && <Documentation />}
        {activeSection === 'faq' && <FAQ />}
        {activeSection === 'tutorials' && <Tutorials />}
        {activeSection === 'support' && <ContactSupport />}
        {activeSection === 'tickets' && <SupportTickets />}
        {activeSection === 'status' && <SystemStatus />}
        {activeSection === 'shortcuts' && <KeyboardShortcuts />}
        {activeSection === 'releases' && <ReleaseNotes />}
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="mb-4">Help Center</h1>
        <p className="text-muted-foreground text-lg mb-6">
          Find answers, learn new features, and get the support you need
        </p>

        {/* Search */}
        <div className="max-w-2xl mx-auto relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for help articles, tutorials, or FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-base"
            />
          </div>

          {/* Search Results Dropdown */}
          {(searchQuery || isSearching) && (
            <div className="absolute top-full left-0 right-0 bg-card border rounded-lg shadow-lg mt-2 z-50 max-h-96 overflow-y-auto">
              {isSearching ? (
                <div className="p-4 text-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
                  <p className="text-sm text-muted-foreground mt-2">Searching...</p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="p-2">
                  {searchResults.map((result, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearchResultClick(result)}
                      className="w-full text-left p-3 hover:bg-accent rounded-md transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {getResultIcon(result.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span 
                              className="font-medium"
                              dangerouslySetInnerHTML={{
                                __html: highlightSearchTerm(
                                  result.title || result.question || '',
                                  searchQuery
                                )
                              }}
                            />
                            <Badge variant="secondary" className="text-xs">
                              {getResultTypeLabel(result.type)}
                            </Badge>
                          </div>
                          <p 
                            className="text-sm text-muted-foreground line-clamp-2"
                            dangerouslySetInnerHTML={{
                              __html: highlightSearchTerm(
                                result.description || result.answer || '',
                                searchQuery
                              )
                            }}
                          />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : searchQuery ? (
                <div className="p-4 text-center">
                  <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
                  <div className="mt-3">
                    <Button variant="outline" onClick={() => handleSectionChange('support')}>
                      Contact Support
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Search Suggestions */}
        {!searchQuery && (
          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-2">Popular searches:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {SEARCH_SUGGESTIONS.slice(0, 5).map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setSearchQuery(suggestion)}
                  className="text-xs bg-muted hover:bg-accent px-3 py-1 rounded-full transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span className="text-2xl font-bold">150+</span>
            </div>
            <p className="text-sm text-muted-foreground">Help Articles</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Play className="w-5 h-5 text-green-600" />
              <span className="text-2xl font-bold">25+</span>
            </div>
            <p className="text-sm text-muted-foreground">Video Tutorials</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-orange-600" />
              <span className="text-2xl font-bold">2-4h</span>
            </div>
            <p className="text-sm text-muted-foreground">Avg Response Time</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-5 h-5 text-purple-600" />
              <span className="text-2xl font-bold">98%</span>
            </div>
            <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Help Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {HELP_SECTIONS.map((section) => {
          const IconComponent = {
            BookOpen,
            HelpCircle,
            Play,
            MessageCircle,
            Ticket,
            Activity,
            Keyboard,
            GitBranch
          }[section.icon] || BookOpen;

          return (
            <Card key={section.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent 
                className="p-6 text-center"
                onClick={() => handleSectionChange(section.id)}
              >
                <div className="mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{section.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{section.description}</p>
                <Button variant="ghost" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Popular Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Popular Articles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Popular Articles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {POPULAR_ARTICLES.slice(0, 5).map((article, index) => (
                <div 
                  key={article.id} 
                  className="flex items-start gap-3 p-3 hover:bg-accent rounded-lg cursor-pointer transition-colors"
                  onClick={() => handleSectionChange('documentation')}
                >
                  <div className="w-6 h-6 bg-primary/10 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xs font-medium text-primary">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">{article.title}</h4>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{article.views.toLocaleString()} views</span>
                      <span>•</span>
                      <span>{article.helpful} helpful</span>
                      <span>•</span>
                      <Badge variant="secondary" className="text-xs">
                        {HELP_CATEGORIES.find(c => c.id === article.category)?.name}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact Options */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Need More Help?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {CONTACT_METHODS.map((method) => {
                const IconComponent = {
                  Ticket,
                  MessageCircle,
                  Mail,
                  Phone
                }[method.icon] || MessageCircle;

                return (
                  <div 
                    key={method.id}
                    className="flex items-center gap-3 p-3 hover:bg-accent rounded-lg cursor-pointer transition-colors"
                    onClick={() => handleSectionChange(method.id === 'ticket' ? 'support' : 'support')}
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{method.name}</h4>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                        <span>Response: {method.responseTime}</span>
                        <span>•</span>
                        <span>{method.available}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feature Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Browse by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {HELP_CATEGORIES.map((category) => {
              const IconComponent = {
                PlayCircle,
                DollarSign,
                ShoppingCart,
                CreditCard,
                Package,
                Users,
                FolderOpen,
                BarChart3,
                Settings,
                Shield
              }[category.icon] || BookOpen;

              return (
                <button
                  key={category.id}
                  onClick={() => handleSectionChange('documentation')}
                  className="p-4 text-center hover:bg-accent rounded-lg transition-colors group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-medium text-sm mb-1">{category.name}</h4>
                  <p className="text-xs text-muted-foreground">{category.description}</p>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Help;