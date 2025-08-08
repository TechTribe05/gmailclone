import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-600 text-sm py-4">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div>
          <p>0% of 15 GB used</p>
        </div>
        <div className="space-x-2">
          <a href="#" className="hover:underline">Terms</a> · 
          <a href="#" className="hover:underline">Privacy</a> · 
          <a href="#" className="hover:underline">Program Policies</a>
        </div>
        <div>
          <p>Last account activity: 39 minutes ago</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;