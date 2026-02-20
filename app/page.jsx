import { CopyGenerator } from '../components/copy-generator';

export default function Page() {
    return (
        <div className="flex flex-col gap-8 sm:gap-10">
            <section>
                <h1 className="mb-3">Changelog Copy Generator</h1>
                <p className="text-base sm:text-lg text-white/60 max-w-2xl">
                    Paste a Netlify changelog URL and generate ready-to-post marketing copy
                    for X and LinkedIn.
                </p>
            </section>
            <CopyGenerator />
        </div>
    );
}
