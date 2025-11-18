const Header = () => {
  return (
    <header className="bg-white sticky top-0 z-50 w-full">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-20 py-7.5 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src="/whatnxt-logo.png"
            alt="WhatNxt Logo"
            className="h-12.5 w-auto"
          />
        </div>
        <div className="flex items-center">
          <button 
            className="bg-dark text-white px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity font-bold text-base sm:text-lg"
            aria-label="Download WhatNxt App"
          >
            Download App
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;