import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center py-4 mt-10">
      <p>© {new Date().getFullYear()} Mon Santé Animal — Tous droits réservés</p>
    </footer>
  );
}

export default Footer;