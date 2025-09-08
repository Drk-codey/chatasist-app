import React from "react";

export default function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-semibold mb-4">{title}</h4>
      <ul className="space-y-2 text-sm text-gray-500">
        {links.map((link, i) => (
          <li key={i}>
            <a href="#" className="hover:text-purple-600">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
