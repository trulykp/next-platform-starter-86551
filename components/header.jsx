import Image from 'next/image';
import Link from 'next/link';
import netlifyLogo from 'public/netlify-logo.svg';

export function Header() {
    return (
        <nav className="flex items-center gap-4 pt-6 pb-8 sm:pt-10 sm:pb-12">
            <Link href="/" className="flex items-center gap-3 no-underline">
                <Image src={netlifyLogo} alt="Netlify logo" className="w-28 sm:w-32" />
            </Link>
            <span className="text-xs sm:text-sm font-medium text-white/50 border-l border-white/20 pl-3 sm:pl-4">
                Changelog Copy Generator
            </span>
        </nav>
    );
}
