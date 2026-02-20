import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';

export const metadata = {
    title: 'Changelog Copy Generator | Netlify',
    description: 'Generate short-form marketing copy from Netlify changelog posts for X and LinkedIn.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </head>
            <body className="antialiased text-white bg-neutral-950">
                <div className="flex flex-col min-h-screen px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col w-full max-w-3xl mx-auto grow">
                        <Header />
                        <main className="grow">{children}</main>
                        <Footer />
                    </div>
                </div>
            </body>
        </html>
    );
}
