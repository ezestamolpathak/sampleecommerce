import React, { Component } from 'react'
// ...existing code...
import {Link} from 'react-router-dom';
import {ProductConsumer} from '../context';
import PropTypes from 'prop-types';
import { ThemeConsumer } from './context/ThemeContexts';

export default class Product extends Component {
    render() {
        const {id, title, img, price, inCart} = this.props.product;
        return (
            <ThemeConsumer>
        {({ theme }) => (
            <div className="col-9 mx-auto col-md-6 col-lg-3 my-3">
               <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full group`}>
                <ProductConsumer>
                        {value => (
                          <div className="relative overflow-hidden p-5 flex-1 flex flex-col justify-between" onClick={() => value.handleDetail(id)}>
                            <Link to="/details">
                                <img src={img} alt="product" className="w-full h-48 object-contain rounded-lg transform group-hover:scale-105 transition-transform duration-300" />
                            </Link>
                            <button className={`absolute bottom-4 right-4 px-3 py-2 rounded-lg bg-blue-500 text-white text-lg shadow-lg transition-all duration-300 ${inCart ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}`}
                                disabled={inCart}
                                onClick={() => {
                                    value.addToCart(id);
                                    value.openModal(id);
                                }}>
                                {inCart ? (<span className="text-sm">In Cart</span>)
                                    : (<i className="fas fa-cart-plus" />)}
                            </button>
                        </div>
                        )}
                </ProductConsumer>
                 <div className={`flex items-center justify-between px-4 py-3 border-t ${theme ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                     <p className={`font-medium ${theme ? 'text-white' : 'text-gray-800'}`}>
                         {title}
                     </p>
                     <h5 className={`font-semibold ${theme ? 'text-blue-400' : 'text-blue-600'}`}>
                         <span className="mr-1">$</span>
                         {price}
                     </h5>
                 </div>
               </div>
            </div>
              )}
              </ThemeConsumer>
        );
    }
}
Product.propTypes = {
    product:PropTypes.shape({
        id:PropTypes.number,
        img:PropTypes.string,
        title:PropTypes.string,
        price:PropTypes.number,
        inCart:PropTypes.bool
    }).isRequired
}
// ...existing code...