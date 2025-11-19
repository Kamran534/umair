import React from 'react';
import Navbar from '../components/Navbar';
import AboutSection from '../components/AboutSection';
import Counts from '../components/Counts';
import CTABanner from '../components/CTABanner';

const About = () => {
    return (
        <>
            <Navbar bgDark={true} />
            <section className="about">
                <div className="container">
                    <AboutSection />
                    <Counts />
                    <CTABanner />
                </div>
            </section>
        </>
    );
};

export default About;
