import { Outfit, Ovo } from 'next/font/google';
import './globals.css';

export const metadata = {
    title: 'Jashan Garg | Software & AI Engineer',
    description:
        'Portfolio of Jashan Garg, a CSE (AI) student at PEC Chandigarh building full-stack and AI products.',
};

const outfit = Outfit({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-outfit',
});

const ovo = Ovo({
    subsets: ['latin'],
    weight: ['400'],
    variable: '--font-ovo',
});

export default function RootLayout({ children }) {
    return (
        <html
            lang="en"
            className={`${outfit.variable} ${ovo.variable} scroll-smooth`}
        >
            <body className="antialiased leading-8 overflow-x-hidden">
                {children}
            </body>
        </html>
    );
}
