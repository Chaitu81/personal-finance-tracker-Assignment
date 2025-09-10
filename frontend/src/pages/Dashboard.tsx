import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
const data = [{name:'Food', value:400},{name:'Transport', value:300},{name:'Bills', value:300}];
const COLORS = ['#6366F1','#10B981','#EF4444'];
export default function Dashboard(){
  return (
    <div className="container">
      <header><h1>Dashboard</h1></header>
      <div className="card">
        <h3>Spending by category (sample)</h3>
        <div style={{width: '100%', height: 300}}>
          <ResponsiveContainer>
            <PieChart>
              <Pie dataKey="value" data={data} cx="50%" cy="50%" outerRadius={80} label>
                {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
