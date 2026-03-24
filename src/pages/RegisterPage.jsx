import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { axiosInstance } from '../api/axiosInstance';
import { useNavigate } from 'react-router-dom'; 

const RegisterPage = () => {
  const { register, handleSubmit, watch, formState: { errors, isValid } } = useForm({ mode: "onChange" });
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); 
  
  const selectedRoleId = watch("role_id", "3");

  useEffect(() => {
    axiosInstance.get("/roles")
      .then(res => setRoles(res.data))
      .catch(err => console.error("Roller alınamadı:", err));
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);
    const formData = {
      name: data.name,
      email: data.email,
      password: data.password,
      role_id: data.role_id,
      ...(data.role_id === "2" && {
        store: {
          name: data.store_name,
          phone: data.store_phone,
          tax_no: data.tax_no,
          bank_account: data.bank_account
        }
      })
    };

    try {
      await axiosInstance.post("/signup", formData);
      alert("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz.");
      navigate("/login");
    } catch (err) {
      alert("Hata: " + (err.response?.data?.message || "Kayıt başarısız."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-[500px] py-20 px-4 font-montserrat">
      <h2 className="text-3xl font-bold text-[#252B42] text-center mb-10 uppercase">Sign Up</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        
        <div>
          <label className="block text-sm font-bold mb-2">Full Name</label>
          <input {...register("name", { required: "İsim zorunludur", minLength: 3 })} className="w-full border p-3 rounded outline-[#23A6F0]" />
          {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
        </div>

        <div>
          <label className="block text-sm font-bold mb-2">Email</label>
          <input {...register("email", { required: "Email zorunludur", pattern: /^\S+@\S+$/i })} className="w-full border p-3 rounded outline-[#23A6F0]" />
        </div>

        <div>
          <label className="block text-sm font-bold mb-2">Password</label>
          <input type="password" {...register("password", { required: true, minLength: 8 })} className="w-full border p-3 rounded outline-[#23A6F0]" />
        </div>

        <div>
          <label className="block text-sm font-bold mb-2">Role</label>
          <select {...register("role_id")} className="w-full border p-3 rounded bg-white outline-[#23A6F0]">
            {roles.map(role => <option key={role.id} value={role.id}>{role.name}</option>)}
          </select>
        </div>

        {selectedRoleId === "2" && (
          <div className="bg-[#FAFAFA] p-4 rounded border flex flex-col gap-3 border-[#23A6F0]/30">
            <input placeholder="Store Name" {...register("store_name", { required: true, minLength: 3 })} className="border p-2 rounded" />
            <input placeholder="Store Phone" {...register("store_phone", { required: true })} className="border p-2 rounded" />
            <input placeholder="Tax ID (TXXXXVXXXXXX)" {...register("tax_no", { required: true, pattern: /^T\d{4}V\d{6}$/ })} className="border p-2 rounded" />
          </div>
        )}

        <button 
          disabled={!isValid || loading}
          type="submit" 
          className="bg-[#23A6F0] text-white py-4 rounded font-bold hover:bg-blue-600 disabled:bg-gray-400 transition-colors mt-4"
        >
          {loading ? "Sending..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;