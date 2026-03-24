import { axiosInstance } from '../../api/axiosInstance';
import { setProductList, setCategories, setFetchState, setTotal } from '../reducers/productReducer';


export const fetchProducts = (params = {}) => async (dispatch) => {
  dispatch(setFetchState('FETCHING'));
  try {
    const response = await axiosInstance.get('/products', { params });
    dispatch(setProductList(response.data.products));
    dispatch(setTotal(response.data.total));
    dispatch(setFetchState('FETCHED'));
  } catch (error) {
    console.error("Ürünler çekilemedi:", error);
    dispatch(setFetchState('ERROR'));
  }
};


export const fetchCategories = () => async (dispatch) => {
  try {
    const response = await axiosInstance.get('/categories');
    dispatch(setCategories(response.data));
  } catch (error) {
    console.error("Kategoriler çekilemedi:", error);
  }
};