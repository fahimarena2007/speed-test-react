import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { Button } from '../ui/button';
import { 
  Search, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ThumbsUp, 
  ThumbsDown,
  TrendingUp,
  Star
} from 'lucide-react';
import { FAQ_ITEMS, HELP_CATEGORIES } from './constants';
import { searchContent, filterByCategory, sortContent } from './utils';

const FAQ: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [openItems, setOpenItems] = useState<string[]>([]);

  const filteredFAQs = sortContent(
    filterByCategory(
      searchContent(searchQuery, FAQ_ITEMS),
      selectedCategory
    ),
    sortBy
  );

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleHelpfulVote = (faqId: string, isHelpful: boolean) => {
    // In real app, this would make an API call
    console.log(`FAQ ${faqId} marked as ${isHelpful ? 'helpful' : 'not helpful'}`);
  };

  const popularFAQs = FAQ_ITEMS.sort((a, b) => b.popularity - a.popularity).slice(0, 5);

  return (
    <div>
      <div className="mb-6">
        <h1 className="mb-2">Frequently Asked Questions</h1>
        <p className="text-muted-foreground">
          Find quick answers to the most common questions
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
                  placeholder="Search FAQs..."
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main FAQ List */}
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <Card key={faq.id}>
                <Collapsible 
                  open={openItems.includes(faq.id)}
                  onOpenChange={() => toggleItem(faq.id)}
                >
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-accent/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {HELP_CATEGORIES.find(c => c.id === faq.category)?.name}
                            </Badge>
                            {index < 3 && (
                              <Badge variant="outline" className="text-xs flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                Popular
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-base font-medium text-left">
                            {faq.question}
                          </CardTitle>
                        </div>
                        <div className="ml-4">
                          {openItems.includes(faq.id) ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      <div className="prose prose-sm max-w-none mb-4">
                        <p>{faq.answer}</p>
                      </div>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {faq.tags.map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      {/* Helpful buttons */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Was this helpful?</span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleHelpfulVote(faq.id, true)}
                          >
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            Yes
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleHelpfulVote(faq.id, false)}
                          >
                            <ThumbsDown className="w-4 h-4 mr-1" />
                            No
                          </Button>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {faq.popularity}% found this helpful
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No FAQs found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms or browse by category.
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Star className="w-5 h-5" />
                Most Popular
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {popularFAQs.map((faq, index) => (
                  <button
                    key={faq.id}
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(faq.category);
                      toggleItem(faq.id);
                    }}
                    className="w-full text-left p-3 hover:bg-accent rounded-lg transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-xs font-medium text-primary bg-primary/10 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium line-clamp-2">{faq.question}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {faq.popularity}% helpful
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Browse by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {HELP_CATEGORIES.map((category) => {
                  const categoryCount = FAQ_ITEMS.filter(faq => faq.category === category.id).length;
                  return (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setSearchQuery('');
                      }}
                      className={`w-full text-left p-2 rounded-lg transition-colors ${
                        selectedCategory === category.id 
                          ? 'bg-primary text-primary-foreground' 
                          : 'hover:bg-accent'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{category.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {categoryCount}
                        </Badge>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FAQ;