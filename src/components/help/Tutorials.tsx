import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Play, Clock, BarChart3, ChevronRight } from 'lucide-react';
import { TUTORIALS, HELP_CATEGORIES } from './constants';

const Tutorials: React.FC = () => {
  const [selectedTutorial, setSelectedTutorial] = useState<any>(null);

  if (selectedTutorial) {
    return (
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={() => setSelectedTutorial(null)} className="mb-6">
          ← Back to Tutorials
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{selectedTutorial.title}</CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {selectedTutorial.duration}
              </div>
              <Badge variant="secondary">{selectedTutorial.difficulty}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-6">
              <Play className="w-16 h-16 text-muted-foreground" />
            </div>
            
            <p className="text-muted-foreground mb-6">{selectedTutorial.description}</p>
            
            <h3 className="font-semibold mb-4">Tutorial Steps:</h3>
            <ol className="space-y-2">
              {selectedTutorial.steps.map((step: string, index: number) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="mb-2">Video Tutorials</h1>
        <p className="text-muted-foreground">
          Step-by-step video guides to help you master the system
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TUTORIALS.map((tutorial) => (
          <Card key={tutorial.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-0">
              <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center relative overflow-hidden">
                <Play className="w-12 h-12 text-muted-foreground group-hover:text-primary transition-colors" />
                <div className="absolute top-2 left-2">
                  <Badge variant="secondary" className="text-xs">
                    {tutorial.duration}
                  </Badge>
                </div>
                <div className="absolute top-2 right-2">
                  <Badge variant="outline" className="text-xs">
                    {tutorial.difficulty}
                  </Badge>
                </div>
              </div>
              
              <div className="p-4">
                <Badge variant="secondary" className="text-xs mb-2">
                  {HELP_CATEGORIES.find(c => c.id === tutorial.category)?.name}
                </Badge>
                
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                  {tutorial.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4">
                  {tutorial.description}
                </p>
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full"
                  onClick={() => setSelectedTutorial(tutorial)}
                >
                  Watch Tutorial
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Tutorials;