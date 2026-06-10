/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import FeaturedDivisions from './components/FeaturedDivisions';
import Editorial from './components/Editorial';
import NewArrivals from './components/NewArrivals';
import MoreThanFashion from './components/MoreThanFashion';
import MasonryGallery from './components/MasonryGallery';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <BrandStory />
        <FeaturedDivisions />
        <Editorial />
        <NewArrivals />
        <MoreThanFashion />
        <MasonryGallery />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

