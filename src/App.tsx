/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Significance from './components/Significance';
import Story from './components/Story';
import DivineSecrets from './components/DivineSecrets';
import Events from './components/Events';
import HowItWorks from './components/HowItWorks';
import Registration from './components/Registration';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  return (
    <div className="selection:bg-gold/30 selection:text-maroon-deep scroll-smooth">
      <Navbar currency={currency} setCurrency={setCurrency} />
      <main>
        <Hero currency={currency} />
        <Significance />
        <Story />
        <DivineSecrets />
        <Events currency={currency} />
        <HowItWorks />
        <Registration currency={currency} />
        <FAQ currency={currency} />
      </main>
      <Footer />
    </div>
  );
}

