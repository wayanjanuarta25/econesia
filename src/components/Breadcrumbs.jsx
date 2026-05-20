import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items }) {
  return (
    <nav className="flex py-3 px-4 sm:px-6 bg-slate-100/50 border border-slate-200/50 rounded-2xl text-xs sm:text-sm mb-6" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2 flex-wrap">
        {/* Home Base */}
        <li className="inline-flex items-center">
          <Link
            to="/"
            className="inline-flex items-center text-slate-500 hover:text-emerald-600 transition-colors font-medium"
          >
            <Home size={14} className="mr-1 sm:mr-1.5" />
            Beranda
          </Link>
        </li>
        
        {/* Dynamic Nodes */}
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <li key={index} className="inline-flex items-center">
              <ChevronRight size={14} className="text-slate-400 mx-1 sm:mx-1.5 flex-shrink-0" />
              {isLast ? (
                <span className="text-slate-900 font-semibold max-w-[150px] sm:max-w-xs truncate" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="text-slate-500 hover:text-emerald-600 transition-colors font-medium"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
