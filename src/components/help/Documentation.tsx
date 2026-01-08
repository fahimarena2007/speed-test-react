import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Search, 
  BookOpen, 
  ChevronRight, 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  Share, 
  Printer,
  Eye,
  Clock
} from 'lucide-react';
import { HELP_CATEGORIES, POPULAR_ARTICLES } from './constants';
import { searchContent, filterByCategory, sortContent, trackHelpfulVote } from './utils';

const Documentation: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  // Mock documentation articles - in real app, this would come from API
  const [articles] = useState([
    {
      id: 'doc-001',
      title: 'Getting Started with Your First Invoice',
      category: 'sales',
      content: `
        <h2>Creating Your First Invoice</h2>
        <p>Welcome to our comprehensive guide on creating invoices. This step-by-step tutorial will walk you through the entire process.</p>
        
        <h3>Step 1: Navigate to Invoices</h3>
        <p>From your dashboard, click on <strong>Sales</strong> in the sidebar, then select <strong>Invoices</strong>.</p>
        
        <h3>Step 2: Create New Invoice</h3>
        <p>Click the <strong>"New Invoice"</strong> button to start creating your first invoice.</p>
        
        <h3>Step 3: Select Customer</h3>
        <p>Choose an existing customer from the dropdown or click <strong>"Add Customer"</strong> to create a new one.</p>
        
        <h3>Step 4: Add Line Items</h3>
        <p>Add your products or services:</p>
        <ul>
          <li>Enter the description of the item</li>
          <li>Set the quantity</li>
          <li>Enter the rate/price</li>
          <li>Tax will be calculated automatically</li>
        </ul>
        
        <h3>Step 5: Review and Send</h3>
        <p>Review all the details, then you can:</p>
        <ul>
          <li>Save as draft</li>
          <li>Send via email</li>
          <li>Download as PDF</li>
        </ul>
        
        <div class="bg-blue-50 p-4 rounded-lg mt-4">
          <h4>💡 Pro Tip</h4>
          <p>Set up invoice templates to save time on recurring invoices!</p>
        </div>
      `,
      views: 15420,
      helpful: 142,
      lastUpdated: '2024-03-10',
      readTime: '5 min',
      difficulty: 'Beginner',
      tags: ['invoice', 'sales', 'getting started']
    },
    {
      id: 'doc-002',
      title: 'Setting Up Bank Account Integration',
      category: 'banking',
      content: `
        <h2>Connecting Your Bank Account</h2>
        <p>Automate your bookkeeping by connecting your bank accounts directly to the system.</p>
        
        <h3>Supported Banks</h3>
        <p>We support over 12,000 financial institutions including:</p>
        <ul>
          <li>Major banks (Chase, Bank of America, Wells Fargo, etc.)</li>
          <li>Credit unions</li>
          <li>Online banks</li>
          <li>Business banking accounts</li>
        </ul>
        
        <h3>Connection Process</h3>
        <ol>
          <li>Go to <strong>Banking > Bank Accounts</strong></li>
          <li>Click <strong>"Connect Bank Account"</strong></li>
          <li>Search for your bank</li>
          <li>Enter your online banking credentials</li>
          <li>Select the accounts to connect</li>
        </ol>
        
        <h3>Security</h3>
        <p>Your banking credentials are encrypted and secure:</p>
        <ul>
          <li>256-bit SSL encryption</li>
          <li>Bank-level security protocols</li>
          <li>No storage of credentials</li>
          <li>Read-only access to accounts</li>
        </ul>
        
        <div class="bg-green-50 p-4 rounded-lg mt-4">
          <h4>✅ Benefits</h4>
          <ul>
            <li>Automatic transaction import</li>
            <li>Real-time balance updates</li>
            <li>Simplified reconciliation</li>
            <li>Reduced manual data entry</li>
          </ul>
        </div>
      `,
      views: 12350,
      helpful: 118,
      lastUpdated: '2024-03-08',
      readTime: '7 min',
      difficulty: 'Intermediate',
      tags: ['banking', 'integration', 'automation']
    },
    {
      id: 'doc-003',
      title: 'Understanding Financial Reports',
      category: 'reports',
      content: `
        <h2>Key Financial Reports Explained</h2>
        <p>Learn how to read and interpret the most important financial reports for your business.</p>
        
        <h3>Profit & Loss Statement</h3>
        <p>Shows your revenue, expenses, and profit over a specific period.</p>
        <h4>Key Components:</h4>
        <ul>
          <li><strong>Revenue:</strong> Total income from sales</li>
          <li><strong>Cost of Goods Sold:</strong> Direct costs of products/services</li>
          <li><strong>Gross Profit:</strong> Revenue minus COGS</li>
          <li><strong>Operating Expenses:</strong> Business running costs</li>
          <li><strong>Net Profit:</strong> Final profit after all expenses</li>
        </ul>
        
        <h3>Balance Sheet</h3>
        <p>Snapshot of your business's financial position at a specific point in time.</p>
        <h4>Components:</h4>
        <ul>
          <li><strong>Assets:</strong> What you own (cash, inventory, equipment)</li>
          <li><strong>Liabilities:</strong> What you owe (loans, accounts payable)</li>
          <li><strong>Equity:</strong> Owner's stake in the business</li>
        </ul>
        
        <h3>Cash Flow Statement</h3>
        <p>Tracks the movement of cash in and out of your business.</p>
        <h4>Categories:</h4>
        <ul>
          <li><strong>Operating Activities:</strong> Day-to-day business operations</li>
          <li><strong>Investing Activities:</strong> Equipment purchases, investments</li>
          <li><strong>Financing Activities:</strong> Loans, owner investments</li>
        </ul>
        
        <div class="bg-yellow-50 p-4 rounded-lg mt-4">
          <h4>⚠️ Important</h4>
          <p>Review these reports monthly to maintain financial health and make informed business decisions.</p>
        </div>
      `,
      views: 9870,
      helpful: 95,
      lastUpdated: '2024-03-05',
      readTime: '12 min',
      difficulty: 'Advanced',
      tags: ['reports', 'financial analysis', 'business intelligence']
    }
  ]);

  const filteredArticles = sortContent(
    filterByCategory(
      searchContent(searchQuery, articles),
      selectedCategory
    ),
    sortBy
  );

  const handleArticleClick = (article: any) => {
    setSelectedArticle(article);
    // Track article view
    article.views += 1;
  };

  const handleHelpfulVote = async (isHelpful: boolean) => {
    if (selectedArticle) {
      await trackHelpfulVote(selectedArticle.id, isHelpful);
      if (isHelpful) {
        selectedArticle.helpful += 1;
      }
    }
  };

  const handlePrint = () => {
    if (selectedArticle) {
      const printWindow = window.open('', '_blank');
      printWindow?.document.write(`
        <html>
          <head>
            <title>${selectedArticle.title}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1, h2, h3 { color: #333; }
              .article-meta { background: #f5f5f5; padding: 10px; margin-bottom: 20px; }
            </style>
          </head>
          <body>
            <div class="article-meta">
              <h1>${selectedArticle.title}</h1>
              <p>Last updated: ${selectedArticle.lastUpdated} | Read time: ${selectedArticle.readTime}</p>
            </div>
            ${selectedArticle.content}
          </body>
        </html>
      `);
      printWindow?.document.close();
      printWindow?.print();
    }
  };

  const handleShare = async () => {
    if (selectedArticle) {
      try {
        await navigator.share({
          title: selectedArticle.title,
          text: `Check out this helpful article: ${selectedArticle.title}`,
          url: window.location.href
        });
      } catch (err) {
        // Fallback to copy to clipboard
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
    }
  };

  // Article view
  if (selectedArticle) {
    return (
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={() => setSelectedArticle(null)} className="mb-6">
          ← Back to Documentation
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl mb-2">{selectedArticle.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {selectedArticle.readTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {selectedArticle.views.toLocaleString()} views
                      </div>
                      <Badge variant="secondary">{selectedArticle.difficulty}</Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleShare}>
                      <Share className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={handlePrint}>
                      <Printer className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div 
                  className="prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
                />

                {/* Article Footer */}
                <div className="mt-8 pt-6 border-t">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Was this article helpful?</p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleHelpfulVote(true)}>
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          Yes
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleHelpfulVote(false)}>
                          <ThumbsDown className="w-4 h-4 mr-1" />
                          No
                        </Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Last updated: {selectedArticle.lastUpdated}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {selectedArticle.helpful} people found this helpful
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Related Articles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {articles
                    .filter(a => a.id !== selectedArticle.id && a.category === selectedArticle.category)
                    .slice(0, 3)
                    .map(article => (
                      <button
                        key={article.id}
                        onClick={() => handleArticleClick(article)}
                        className="w-full text-left p-3 hover:bg-accent rounded-lg transition-colors"
                      >
                        <h4 className="font-medium text-sm mb-1">{article.title}</h4>
                        <p className="text-xs text-muted-foreground">{article.readTime} read</p>
                      </button>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">Article Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selectedArticle.tags.map((tag: string, index: number) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Article list view
  return (
    <div>
      <div className="mb-6">
        <h1 className="mb-2">Documentation</h1>
        <p className="text-muted-foreground">
          Comprehensive guides and documentation for all features
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search documentation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {HELP_CATEGORIES.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popularity">Most Popular</SelectItem>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="title">Alphabetical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-6" onClick={() => handleArticleClick(article)}>
              <div className="flex items-start justify-between mb-3">
                <Badge variant="secondary" className="text-xs">
                  {HELP_CATEGORIES.find(c => c.id === article.category)?.name}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {article.difficulty}
                </Badge>
              </div>
              
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {article.readTime}
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {article.views.toLocaleString()}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <ThumbsUp className="w-4 h-4" />
                  {article.helpful}
                </div>
                <span>•</span>
                <span>Updated {article.lastUpdated}</span>
              </div>
              
              <div className="flex justify-end mt-4">
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No articles found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or filters.
          </p>
        </div>
      )}
    </div>
  );
};

export default Documentation;