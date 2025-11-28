import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black/40 border-t border-gray-800 text-center">
        <div className="container mx-auto px-4">
            <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} AI Bot Launchpad. Все права защищены.
            </p>
            <p className="text-gray-600 text-xs mt-2">
                Не является публичной офертой.
            </p>
        </div>
    </footer>
  );
};

export default Footer;