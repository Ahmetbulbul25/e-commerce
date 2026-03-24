import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { axiosInstance } from '../api/axiosInstance';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/reducers/globalReducer';
import { useNavigate } from 'react-router-dom'; 

const LoginPage = () => {
  const { register, handleSubmit } = useForm();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate(); 

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post("/login", data);
      localStorage.setItem("token", res.data.token);
      dispatch(setUser(res.data));
      alert("Giriş başarılı!");
      navigate("/"); 
    } catch (err) {
      alert("Giriş bilgileri hatalı veya kullanıcı bulunamadı.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-[400px] py-24 px-4 font-montserrat text-center">
      <h2 className="text-3xl font-bold text-[#252B42] mb-10 uppercase">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <input 
          {...register("email")} 
          placeholder="Email" 
          className="border p-4 rounded outline-[#23A6F0]" 
        />
        <input 
          {...register("password")} 
          type="password" 
          placeholder="Password" 
          className="border p-4 rounded outline-[#23A6F0]" 
        />
        <button 
          className="bg-[#23A6F0] text-white py-4 rounded font-bold hover:bg-blue-600 transition-colors"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;