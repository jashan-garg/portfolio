'use client';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Navbar from './components/Navbar.jsx';
import Projects from './components/Projects.jsx';

export default function Home() {
    return (
        <>
            <Navbar />
            <Header />
            <About />
            <Projects />
            <section id="business" className="relative z-10 mx-auto max-w-4xl px-6 py-12">
                <div className="rounded-3xl border border-[#c7d8cc] bg-[#f5faef] p-7 text-[#153926] sm:p-10">
                    <h2 className="text-4xl font-semibold">LAPLINE</h2>
                    <p>Legal business name: LAPLINE</p>
                    <p className="mt-2">I run LAPLINE as a sole proprietor. We build WhatsApp booking, customer management and automation software for local businesses.</p>
                    <div className="mt-4 flex flex-wrap gap-x-7 gap-y-1 underline underline-offset-4">
                        <a href="/lapline">Business details</a>
                        <a href="https://lapline.jashangarg.in">LAPLINE website</a>
                        <a href="https://lapline.jashangarg.in/contact">Contact LAPLINE</a>
                    </div>
                </div>
            </section>
            <Contact />
            <Footer />
        </>
    );
}
