
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-6xl text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-light text-transparent bg-clip-text">
        AI Headshot Generator
      </h1>
      <p className="mt-3 text-lg text-text-secondary max-w-2xl mx-auto">
        Craft the perfect photorealistic headshot. Select from the options below and let AI bring your vision to life.
      </p>
    </header>
  );
};

export default Header;
