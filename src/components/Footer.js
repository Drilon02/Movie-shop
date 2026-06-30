import React from 'react';

function Footer() {
  // Get the current year dynamically
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-green-500 py-6">
      <div className="container mx-auto text-center">
        <p>© {currentYear} . All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;