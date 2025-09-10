import { getToken } from '../lib/auth';
import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
export default function Edit(){
  const token = getToken();
  if(!token) { window.location.href = '/login'; }

  const { id } = useParams(); const navigate = useNavigate();
  const [loading,setLoading]=useState(true);
  const [title,setTitle]=useState(''); const [amount,setAmount]=useState<number | ''>(''); const [date,setDate]=useState(''); const [category,setCategory]=useState('');
  useEffect(()=>{ if(!id) return; (async ()=>{ try{ const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/transactions/${id}`); const tx = res.data; setTitle(tx.title); setAmount(tx.amount); setDate(new Date(tx.date).toISOString().slice(0,10)); setCategory(tx.category); }catch(err){ alert('Failed to load'); } setLoading(false); })(); },[id]);
  const onSubmit = async (e:any)=>{ e.preventDefault(); try{ await axios.put(`${import.meta.env.VITE_API_URL}/api/transactions/${id}`, { title, amount: Number(amount), date, category }); navigate('/'); }catch(err:any){ alert(err?.response?.data?.message || 'Error'); } };
  if(loading) return <div className="container"><div className="card">Loading...</div></div>;
  return (
    <div className="container">
      <div className="card">
        <h2>Edit Transaction</h2>
        <form onSubmit={onSubmit}>
          <div><label>Title</label><br/><input value={title} onChange={e=>setTitle(e.target.value)} required/></div>
          <div><label>Amount</label><br/><input value={amount as any} onChange={e=>setAmount(e.target.value)} required/></div>
          <div><label>Date</label><br/><input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></div>
          <div><label>Category</label><br/><input value={category} onChange={e=>setCategory(e.target.value)} required/></div>
          <div style={{marginTop:12}}><button type="submit">Save</button> <button type="button" onClick={()=>navigate('/')}>Cancel</button></div>
        </form>
      </div>
    </div>
  );
}
