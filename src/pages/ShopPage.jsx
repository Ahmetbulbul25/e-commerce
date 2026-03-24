import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { fetchCategories, fetchProducts } from '../store/actions/productActions';
import { addToCart } from '../store/reducers/shoppingCartReducer';

const ShopPage = () => {
  const dispatch = useDispatch();
  const { gender, category } = useParams(); 
  const { categories, productList, fetchState, total } = useSelector((state) => state.product);
  
  
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");

  
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  
  useEffect(() => {
    const params = {
      filter,
      sort,
    };

    
    if (category) {
      const selectedCat = categories.find(c => c.code.includes(category));
      if (selectedCat) {
        params.category = selectedCat.id;
      }
    }

    dispatch(fetchProducts(params));
  }, [dispatch, category, categories]);

  
  const handleFilterSubmit = (e) => {
    e.preventDefault();
    dispatch(fetchProducts({ filter, sort }));
  };

  
  const topCategories = [...categories]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  return (
    <div className="bg-white font-montserrat min-h-screen">
      
      
      <section className="bg-[#FAFAFA] py-12">
        <div className="container mx-auto max-w-[1050px] px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-[#252B42] text-2xl font-bold uppercase tracking-wide">Shop</h2>
            <div className="flex gap-2 text-sm font-bold items-center">
              <Link to="/" className="text-[#252B42] hover:text-[#23A6F0]">Home</Link>
              <span className="text-[#BDBDBD] text-xl font-light">/</span>
              <span className="text-[#BDBDBD]">Shop</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {topCategories.map((cat) => (
              <Link 
                key={cat.id} 
                to={`/shop/${cat.gender === 'e' ? 'erkek' : 'kadin'}/${cat.code.split(':')[1].toLowerCase()}`}
                className="relative h-[223px] group overflow-hidden block shadow-sm"
              >
                <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center text-white group-hover:bg-black/40 transition-all">
                  <h5 className="font-bold text-base uppercase">{cat.title}</h5>
                  <p className="text-sm">5 Items</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-6 border-b border-[#ECECEC] sticky top-[72px] bg-white/95 backdrop-blur-sm z-30">
        <div className="container mx-auto max-w-[1050px] px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[#737373] font-bold text-sm">
            Showing all <span className="text-[#252B42]">{total}</span> results
          </p>
          
          <div className="flex items-center gap-4">
            <span className="text-[#737373] font-bold text-sm">Views:</span>
            <button className="p-3 border border-[#ECECEC] rounded-[5px] text-[#252B42] hover:bg-[#23A6F0] hover:text-white transition-all">
              <i className="fas fa-th-large"></i>
            </button>
            <button className="p-3 border border-[#ECECEC] rounded-[5px] text-[#252B42] hover:bg-[#23A6F0] hover:text-white transition-all">
              <i className="fas fa-list"></i>
            </button>
          </div>

          <form onSubmit={handleFilterSubmit} className="flex flex-wrap items-center gap-3">
            <select 
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-[#F9F9F9] border border-[#DDDDDD] text-[#737373] text-sm rounded-[5px] p-3 outline-none focus:border-[#23A6F0]"
            >
              <option value="">Sort by: Default</option>
              <option value="price:asc">Price: Low to High</option>
              <option value="price:desc">Price: High to Low</option>
              <option value="rating:asc">Rating: Low to High</option>
              <option value="rating:desc">Rating: High to Low</option>
            </select>
            
            <input 
              type="text"
              placeholder="Search products..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-[#F9F9F9] border border-[#DDDDDD] text-[#737373] text-sm rounded-[5px] p-3 outline-none w-44 focus:border-[#23A6F0]"
            />
            
            <button 
              type="submit"
              className="bg-[#23A6F0] text-white px-6 py-3 rounded-[5px] font-bold text-sm hover:bg-blue-600 transition-all shadow-md active:scale-95"
            >
              Filter
            </button>
          </form>
        </div>
      </section>

      
      <section className="py-16">
        <div className="container mx-auto max-w-[1050px] px-4">
          {fetchState === 'FETCHING' ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#23A6F0]"></div>
              <p className="text-[#737373] font-bold">Ürünler yükleniyor Ahmet Bey...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[30px] gap-y-[50px]">
              {productList.length > 0 ? (
                productList.map((product) => (
                  <div key={product.id} className="flex flex-col items-center group cursor-pointer text-center">
                    <div className="w-full h-[427px] overflow-hidden mb-6 bg-[#F5F5F5] relative">
                      <img 
                        src={product.images?.[0]?.url} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            dispatch(addToCart(product));
                            
                          }}
                          className="bg-[#23A6F0] text-white w-full py-3 rounded font-bold shadow-xl hover:bg-blue-600 transition-colors"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                    
                    <h5 className="font-bold text-base text-[#252B42] mb-2 truncate w-full">{product.name}</h5>
                    <p className="font-bold text-sm text-[#737373] mb-3">{product.description.substring(0, 30)}...</p>
                    <div className="flex gap-2 font-bold mb-4">
                      <span className="text-[#BDBDBD] line-through">${(product.price * 1.2).toFixed(2)}</span>
                      <span className="text-[#23856D]">${product.price}</span>
                    </div>
                    
                    
                    <div className="flex gap-1.5 mt-auto">
                      <div className="w-4 h-4 rounded-full bg-[#23A6F0]"></div>
                      <div className="w-4 h-4 rounded-full bg-[#23856D]"></div>
                      <div className="w-4 h-4 rounded-full bg-[#E77C40]"></div>
                      <div className="w-4 h-4 rounded-full bg-[#252B42]"></div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-[#737373]">
                  Aradığınız kriterlere uygun ürün bulunamadı.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default ShopPage;