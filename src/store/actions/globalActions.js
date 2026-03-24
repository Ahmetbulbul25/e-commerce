import { axiosInstance } from '../../api/axiosInstance';
import { setUser } from '../reducers/globalReducer';

export const autoLogin = () => async (dispatch) => {
  const token = localStorage.getItem("token");

  if (token) {
    try {
      
      const res = await axiosInstance.get("/verify");
      
      
      dispatch(setUser(res.data));
      
      
      localStorage.setItem("token", res.data.token);
      
      
      axiosInstance.defaults.headers.common['Authorization'] = res.data.token;
      
    } catch (err) {
      console.error("Oturum süresi dolmuş veya geçersiz token.");
      localStorage.removeItem("token");
      delete axiosInstance.defaults.headers.common['Authorization'];
    }
  }
};