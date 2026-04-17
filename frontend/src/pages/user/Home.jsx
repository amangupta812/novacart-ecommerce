import React from 'react';
import HeroSection from '../../features/home/components/HeroSection';
import FeaturedProducts from '../../features/home/components/FeaturedProducts';
import TrustSection from '../../features/home/components/TrustSection';
import CategorySection from '../../features/home/components/CategorySection';
import NewsletterSection from '../../features/home/components/NewsletterSection';

const Home = () => {
    return (
        <div className="min-h-screen pt-20 overflow-x-hidden bg-gray-900">
            <HeroSection />
            <FeaturedProducts />
            <TrustSection />
            <CategorySection />
            <NewsletterSection />
        </div>
    );
};

export default Home;
