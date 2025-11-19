import React from 'react';
import Navbar from '../components/Navbar';
import CompanyAddress from '../components/CompanyAddress';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const Contact = () => {
    return (
        <>
            <Navbar bgDark={true} />
            <section className="contact-form">
                <div className="container">
                    <div className="form-wrapper">
                        <CompanyAddress />
                        <ContactForm />
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};

export default Contact;
