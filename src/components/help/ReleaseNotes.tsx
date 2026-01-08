import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { GitBranch, Plus, Bug, AlertTriangle } from 'lucide-react';
import { RELEASE_NOTES } from './constants';

const ReleaseNotes: React.FC = () => {
  const getVersionIcon = (type: string) => {
    switch (type) {
      case 'major':
        return <Plus className="w-4 h-4" />;
      case 'minor':
        return <GitBranch className="w-4 h-4" />;
      case 'patch':
        return <Bug className="w-4 h-4" />;
      default:
        return <GitBranch className="w-4 h-4" />;
    }
  };

  const getVersionColor = (type: string) => {
    switch (type) {
      case 'major':
        return 'bg-green-100 text-green-800';
      case 'minor':
        return 'bg-blue-100 text-blue-800';
      case 'patch':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="mb-2">Release Notes</h1>
        <p className="text-muted-foreground">
          Stay up to date with the latest features and improvements
        </p>
      </div>

      <div className="space-y-6">
        {RELEASE_NOTES.map((release, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {getVersionIcon(release.type)}
                    <CardTitle>Version {release.version}</CardTitle>
                  </div>
                  <Badge className={getVersionColor(release.type)}>
                    {release.type}
                  </Badge>
                </div>
                <span className="text-sm text-muted-foreground">
                  {new Date(release.releaseDate).toLocaleDateString()}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{release.title}</h3>
              <p className="text-muted-foreground">{release.description}</p>
            </CardHeader>
            <CardContent>
              {release.features.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-green-600" />
                    New Features
                  </h4>
                  <ul className="space-y-2">
                    {release.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2">
                        <span className="text-green-600 mt-1">•</span>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {release.bugFixes.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Bug className="w-4 h-4 text-blue-600" />
                    Bug Fixes
                  </h4>
                  <ul className="space-y-2">
                    {release.bugFixes.map((fix, fixIndex) => (
                      <li key={fixIndex} className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span className="text-sm">{fix}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {release.breaking.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    Breaking Changes
                  </h4>
                  <ul className="space-y-2">
                    {release.breaking.map((change, changeIndex) => (
                      <li key={changeIndex} className="flex items-start gap-2">
                        <span className="text-red-600 mt-1">•</span>
                        <span className="text-sm">{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ReleaseNotes;