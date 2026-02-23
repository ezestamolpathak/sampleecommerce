import React from 'react';
import Product from './Product';
import Title from './Title';
import { ProductConsumer } from '../context';
import { ThemeConsumer } from './context/ThemeContexts';

class ProductList extends React.Component {
  state = {
    showTopRated: false,
  };

  toggleTopRated = () => {
    this.setState((prevState) => ({ showTopRated: !prevState.showTopRated }));
  };

  render() {
    return (
      <ThemeConsumer>
        {({ theme }) => (
          <ProductConsumer>
            {(value) => {
              const productsToShow = this.state.showTopRated
                ? value.products.filter((product) => product.rating >= 4.5)
                : value.products;

              return (
                <div className={theme ? 'py-5 bg-slate-900' : 'py-5 bg-slate-200'}>
                  <div className="container">
                    {/* Top Rated Products Button on LEFT */}
                 <div className="mb-4 flex justify-start">
  <button
    onClick={this.toggleTopRated}
    className="px-5 py-2 font-semibold rounded !bg-white-600 !text-white hover:!bg-red-700 shadow-md transition-all duration-300"
  >
    {this.state.showTopRated ? 'Show All Products' : 'Top Rated Products'}
  </button>
</div>

                    <Title className="text-light" name="our" title="products" />

                    <div className="row">
                      {productsToShow.length > 0 ? (
                        productsToShow.map((product) => (
                          <Product key={product.id} product={product} />
                        ))
                      ) : (
                        <div className="col-10 mx-auto text-center text-title text-primary">
                          <p style={{ color: 'red' }}>Sorry, no results found!</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            }}
          </ProductConsumer>
        )}
      </ThemeConsumer>
    );
  }
}

export default ProductList;