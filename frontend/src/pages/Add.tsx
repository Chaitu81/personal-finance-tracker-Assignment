import { getToken } from '../lib/auth';
import React, {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function Add(){
  const token = getToken();
  if(!token) { window.location.href = '/login'; }

  const [title,setTitle]=useState(''); const [amount,setAmount]=useState<number | ''>(''); const [date,setDate]=useState(''); const [category,setCategory]=useState('');
  const navigate = useNavigate();
  const onSubmit = async (e:any)=>{ e.preventDefault();
    try{
      await axios.post(import.meta.env.VITE_API_URL + '/api/transactions', { title, amount: Number(amount), date, category });
      navigate('/');
    }catch(err:any){ alert(err?.response?.data?.message || 'Error'); }
  };
  return (
    <div className="container">
      <div className="card">
        <h2>Add Transaction</h2>
        <form onSubmit={onSubmit}>
          <div><label>Title</label><br/><input value={title} onChange={e=>setTitle(e.target.value)} required/></div>
          <div><label>Amount (use - for expense)</label><br/><input value={amount as any} onChange={e=>setAmount(e.target.value)} required/></div>
          <div><label>Date</label><br/><input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></div>
          <div><label>Category</label><br/><input value={category} onChange={e=>setCategory(e.target.value)} required/></div>
          <div style={{marginTop:12}}><button type="submit">Save</button> <button type="button" onClick={()=>navigate('/')}>Cancel</button></div>
        </form>
      </div>
    </div>
  );
}
