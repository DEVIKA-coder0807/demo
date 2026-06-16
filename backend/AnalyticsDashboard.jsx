import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import BurnDownChart from './BurnDownChart';

const fetchBurndownData = async () => {
  const { data } = await axios.get('http://localhost:5000/api/analytics/burndown');
  return data;
};

const AnalyticsDashboard = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['burndownData'],
    queryFn: fetchBurndownData,
  });

  if (isLoading) return <div className="p-8 text-center">Loading Analytics...</div>;
  if (error) return <div className="p-8 text-center text-red-500">Error loading dashboard data.</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Project Analytics</h1>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <BurnDownChart data={data} />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;