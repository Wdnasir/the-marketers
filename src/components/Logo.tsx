import React from 'react';
import { TrendingUp, Share2 } from 'lucide-react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', showText = true }) => {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Logo Icon */}
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
          <Share2 size={20} className="text-white" />
        </div>
        {/* Growth indicator */}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
          <TrendingUp size={10} className="text-white" />
        </div>
      </div>
      
      {/* Company Name */}
      {showText && (
        <div className="flex flex-col">
          <span className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
            The
          </span>
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium -mt-1">
            Marketers
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;