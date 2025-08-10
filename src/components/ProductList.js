import React from 'react';
import Product from './Product';
import Title from './Title';
import { ProductConsumer } from '../context';
import { ThemeConsumer } from './context/ThemeContexts';

class ProductList extends React.Component {
  render() {
    return (
      <ThemeConsumer>
        {({ theme }) => (
          <ProductConsumer>
            {(value) => (
              value.products.length > 0 ?
                <div className={theme ? 'py-8 bg-gray-900 min-h-screen' : 'py-8 bg-gray-100 min-h-screen'}>
                  <div className="max-w-7xl mx-auto px-4">
                    <Title className={theme ? 'text-white mb-8' : 'text-gray-800 mb-8'} name="our" title="products" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                      {value.products.map((product) => (
                        <Product key={product.id} product={product} />
                      ))}
                    </div>
                  </div>
                </div>
                :
                <div className={theme ? 'py-8 bg-gray-900 min-h-screen' : 'py-8 bg-gray-100 min-h-screen'}>
                  <div className="flex flex-col items-center justify-center h-64">
                    <p className="text-2xl font-semibold text-red-500 mb-2">Sorry, no results found!</p>
                    <p className="text-lg text-gray-500">Please check the spelling or try searching for something else.</p>
                  </div>
                </div>

            )
            }
          </ProductConsumer>
        )}
      </ThemeConsumer>
    );
  }
}

export default ProductList;
