
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Condition } from '../types';

interface ConditionChartProps {
  conditions: Condition[];
}

const ConditionChart: React.FC<ConditionChartProps> = ({ conditions }) => {
  const data = conditions.map(c => ({
    name: c.name,
    probability: Math.round(c.probability * 100),
    full: 100
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
          <XAxis type="number" hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            width={120} 
            tick={{ fontSize: 12, fontWeight: 500, fill: '#475569' }} 
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-2 border border-slate-200 shadow-lg rounded-md text-xs">
                    <p className="font-bold text-slate-800">{payload[0].payload.name}</p>
                    <p className="text-blue-600">{payload[0].value}% probability</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="probability" radius={[0, 4, 4, 0]} barSize={24}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.probability > 70 ? '#f43f5e' : entry.probability > 40 ? '#f59e0b' : '#3b82f6'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ConditionChart;
