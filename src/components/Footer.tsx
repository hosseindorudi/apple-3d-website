import React from "react";
import { footerLinks } from "../constants";

const Footer = () => {
  return (
    <footer>
      <div className="info">
        <p>
          more ways to shop: Find an Apple Store or other retailer newr you. Or
          Call 09368659286 at whatsApp.
        </p>
        <img src="/logo.svg" alt="apple logo" />
      </div>
      <hr />
      <div className="links">
        <p>Copy right 2024 Apple Inc All rights reserved</p>
        <ul>
          {footerLinks.map((link) => (
            <li key={link.label}>
              <a href={link.link}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
