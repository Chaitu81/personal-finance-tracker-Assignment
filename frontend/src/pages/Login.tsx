import { saveToken } from '../lib/auth';
import React, {useState} from 'react';
import axios from 'axios';
export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const onSubmit = async (e:any)=>{
    e.preventDefault();
    try{
      const res = await axios.post(import.meta.env.VITE_API_URL + '/api/auth/login',{ email, password });
      import { saveToken } from '../lib/auth'; saveToken(res.data.token); alert('Logged in'); window.location.href = '/';
    }catch(err:any){ alert(err?.response?.data?.message || 'Login failed'); }
  };
  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={onSubmit}>
          <div><label>Email</label><br/><input value={email} onChange={e=>setEmail(e.target.value)} required/></div>
          <div><label>Password</label><br/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
