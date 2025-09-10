import { getToken } from '../lib/auth';
import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

type Tx = { _id: string; title:string; amount:number; date:string; category:string; };

export default function Home(){
  const token = getToken();
  if(!token){ window.location.href = '/login'; }

  const [txs, setTxs] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const navigate = useNavigate();

  const fetch = async (queryParams = {})=> {
    setLoading(true);
    try{
      const params = new URLSearchParams();
      if(startDate) params.append('startDate', startDate);
      if(endDate) params.append('endDate', endDate);
      if(category) params.append('category', category);
      const url = import.meta.env.VITE_API_URL + '/api/transactions' + (params.toString() ? ('?' + params.toString()) : '');
      const res = await axios.get(url);
      setTxs(res.data);
      // extract categories for filter dropdown
      const cats = Array.from(new Set(res.data.map((t:any)=>t.category))).slice(0,20);
      setCategories(cats);
    }catch(err){ alert('Failed to load'); }
    setLoading(false);
  };
  useEffect(()=>{ fetch(); },[]);

  const onFilter = async (e?:any)=>{ if(e) e.preventDefault(); await fetch(); };

  const onDelete = async (id:string)=>{
    if(!confirm('Delete this transaction?')) return;
    try{
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/transactions/${id}`);
      setTxs(t => t.filter(x=>x._id!==id));
    }catch(err){ alert('Delete failed'); }
  };

  // compute summary and pie data
  const total = txs.reduce((s,t)=>s + Number(t.amount), 0);
  const income = txs.filter(t=>t.amount>0).reduce((s,t)=>s + t.amount, 0);
  const expense = txs.filter(t=>t.amount<0).reduce((s,t)=>s + t.amount, 0);
  const byCategory = txs.reduce((acc:any, t)=>{ acc[t.category] = (acc[t.category]||0) + Number(t.amount); return acc; }, {});
  const pieData = Object.keys(byCategory).map(k=>({ name:k, value: Math.abs(byCategory[k]) }));

  
const exportCSV = async ()=>{
  try{
    const url = import.meta.env.VITE_API_URL + '/api/transactions/export/csv';
    const res = await axios.get(url, { responseType:'blob' });
    const blob = new Blob([res.data], { type:'text/csv' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'transactions.csv';
    link.click();
  }catch(err){ alert('Export failed'); }
};

const importCSV = async (e:any)=>{
  const file = e.target.files[0];
  if(!file) return;
  const form = new FormData();
  form.append('file', file);
  try{
    await axios.post(import.meta.env.VITE_API_URL + '/api/transactions/import/csv', form, { headers:{ 'Content-Type':'multipart/form-data' } });
    fetch();
  }catch(err){ alert('Import failed'); }
};


  const COLORS = ['#6366F1','#10B981','#EF4444','#F59E0B','#7C3AED','#06B6D4'];

  return (
    <div className="container">
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>Transactions</h1>
        <div><Link to="/add">+ Add</Link> <Link to="/dashboard" style={{marginLeft:12}}>Dashboard</Link>
        <button onClick={exportCSV} style={{marginLeft:12}}>Export CSV</button>
        <label style={{marginLeft:12}}>
          Import CSV <input type='file' accept='.csv' onChange={importCSV} style={{display:'none'}} />
        </label></div>
      </header>

      <div className="card" style={{marginBottom:16}}>
        <form onSubmit={onFilter} style={{display:'flex',gap:12,alignItems:'end',flexWrap:'wrap'}}>
          <div><label>Start</label><br/><input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} /></div>
          <div><label>End</label><br/><input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} /></div>
          <div><label>Category</label><br/>
            <select value={category} onChange={e=>setCategory(e.target.value)}>
              <option value=''>All</option>
              {categories.map(c=> <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button type="submit">Apply</button>
            <button type="button" onClick={()=>{ setStartDate(''); setEndDate(''); setCategory(''); fetch(); }}>Reset</button>
          </div>
        </form>
        <div style={{marginTop:12}}>
          <strong>Total:</strong> {total} &nbsp; <strong>Income:</strong> {income} &nbsp; <strong>Expense:</strong> {expense}
        </div>
      </div>

      <div className="card" style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:16}}>
        <div>
          {loading ? <div>Loading...</div> : (
            <table style={{width:'100%', borderCollapse:'collapse'}}>
              <thead><tr><th>Title</th><th>Amount</th><th>Date</th><th>Category</th><th>Actions</th></tr></thead>
              <tbody>
                {txs.map(tx=>(
                  <tr key={tx._id}>
                    <td>{tx.title}</td>
                    <td style={{color: tx.amount<0 ? '#ef4444' : '#059669'}}>{tx.amount}</td>
                    <td>{new Date(tx.date).toLocaleDateString()}</td>
                    <td>{tx.category}</td>
                    <td>
                      <button onClick={()=>navigate(`/${tx._id}/edit`)}>Edit</button>
                      <button onClick={()=>onDelete(tx._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {txs.length===0 && <tr><td colSpan={5}>No transactions yet</td></tr>}
              </tbody>
            </table>
          )}
        </div>
        <div style={{height:320}}>
          <h3>Spending by category</h3>
          {pieData.length===0 ? <div>No data</div> : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie dataKey="value" data={pieData} cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
