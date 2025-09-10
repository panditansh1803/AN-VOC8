import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary border-t border-secondary text-center p-3 text-xs text-slate-400 flex-shrink-0">
      <p className="mb-1">
        Developed by Ansh Vashistha | <a href="mailto:vashisthaansh1803@gmail.com" className="hover:text-accent transition-colors">vashisthaansh1803@gmail.com</a>
      </p>
      <p>
        <strong>Disclaimer:</strong> This AI agent is for informational purposes only and does not constitute legal advice. Responses may sometimes be incorrect or outdated. Always consult with a qualified legal professional for any legal concerns.
      </p>
    </footer>
  );
};

export default Footer;
