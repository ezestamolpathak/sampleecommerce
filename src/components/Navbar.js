import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import logo from '../logo.svg';
import { ButtonContainer } from './Button';
import { ThemeContext } from './context/ThemeContexts';
import { FaRegMoon } from 'react-icons/fa';
import { GoSun } from 'react-icons/go';
import { AiOutlineMenu } from 'react-icons/ai'
import { ProductConsumer } from '../context';
import { NavLink } from 'react-router-dom';

class Navbar extends Component {
  static contextType = ThemeContext;

  constructor(props) {
    super(props);
    this.state = {
      isMobile: window.innerWidth <= 768, // Adjust the breakpoint as needed
      menuOpen: false,
    };

    this.handleResize = this.handleResize.bind(this);
    this.handleMenu = this.handleMenu.bind(this);
  }

  componentDidMount() {
    window.addEventListener('resize', this.handleResize);
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.handleResize);
  }

  handleResize() {
    this.setState({
      isMobile: window.innerWidth <= 768, // Adjust the breakpoint as needed
    });
  }

  handleMenu() {
    this.setState((prevState) => ({ menuOpen: !prevState.menuOpen }));
  }

  render() {
    const { theme, toggleTheme } = this.context;
    const { isMobile, menuOpen } = this.state;

    return (
      <nav className="bg-white dark:bg-gray-900 shadow-md px-4 py-2 flex items-center justify-between w-full">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="store" className="h-10 w-10" />
          <span className="text-xl font-bold text-gray-800 dark:text-white">E-Commerce</span>
        </Link>
        {isMobile ? (
          <div className="flex items-center">
            <button className="text-gray-800 dark:text-white text-2xl" onClick={this.handleMenu}>
              <AiOutlineMenu />
            </button>
            {menuOpen && (
              <div className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-lg flex flex-col items-center py-4 z-50">
                <NavLink to="/" className={({ isActive }) => isActive ? "text-blue-600 font-semibold mb-2" : "text-gray-800 dark:text-white mb-2"}>
                  Products
                </NavLink>
                <ProductConsumer>
                  {value => (
                    <input
                      className="border rounded px-2 py-1 mb-2 w-4/5 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white"
                      placeholder="Search for products"
                      onChange={e => value.filterProducts(e.target.value)}
                    />
                  )}
                </ProductConsumer>
                <button className="text-gray-800 dark:text-white mb-2 flex items-center gap-1" onClick={toggleTheme}>
                  {theme ? <><FaRegMoon /> <span>Dark Mode</span></> : <><GoSun /> <span>Light Mode</span></>}
                </button>
                <Link to="/cart" className="w-4/5">
                  <ButtonContainer>
                    <i className="fas fa-cart-plus mr-2"></i>My Cart
                  </ButtonContainer>
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-6">
            <NavLink to="/" className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : "text-gray-800 dark:text-white"}>
              Products
            </NavLink>
            <ProductConsumer>
              {value => (
                <input
                  className="border rounded px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white"
                  placeholder="Search for products"
                  onChange={e => value.filterProducts(e.target.value)}
                />
              )}
            </ProductConsumer>
            <button className="text-gray-800 dark:text-white text-xl" onClick={toggleTheme}>
              {theme ? <FaRegMoon /> : <GoSun />}
            </button>
            <Link to="/cart">
              <ButtonContainer>
                <i className="fas fa-cart-plus mr-2"></i>My Cart
              </ButtonContainer>
            </Link>
          </div>
        )}
      </nav>
    );
  }
}

// ...existing code...

export default Navbar;
