/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AIChat from './components/AIChat';
import Footer from './components/Footer';
import Login from './components/Login';
import NeuralAPI from './components/NeuralAPI';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="bg-black min-h-screen selection:bg-orange-500/30">
      <Header onLoginClick={() => setShowLogin(true)} />
      
      <main>
        <Hero />
        <AIChat />
        <NeuralAPI />
      </main>

      <Footer />

      <AnimatePresence>
        {showLogin && (
          <Login onBack={() => setShowLogin(false)} onLogin={() => setShowLogin(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

