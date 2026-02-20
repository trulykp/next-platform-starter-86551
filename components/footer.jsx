import Link from 'next/link';

export function Footer() {
    return (
        <footer className="pt-12 pb-8 sm:pt-16 sm:pb-12">
            <p className="text-sm text-white/40">
                Powered by{' '}
                <Link
                    href="https://docs.netlify.com/build/ai-gateway/overview/"
                    className="text-primary/70 hover:text-primary no-underline transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Netlify AI Gateway
                </Link>
            </p>
        </footer>
    );
}
