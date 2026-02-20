import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Footer() {
    return (
        <footer className="w-full bg-[#121212] py-20 px-6 border-t border-white/[0.05]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col text-center md:text-left">
                    <h4 className="text-2xl font-bold text-white mb-2">{PORTFOLIO_DATA.personal.name}</h4>
                    <p className="text-zinc-500">{PORTFOLIO_DATA.personal.tagline}</p>
                </div>

                <div className="flex gap-6">
                    {Object.entries(PORTFOLIO_DATA.social).map(([platform, link]) => (
                        <a
                            key={platform}
                            href={link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-zinc-400 hover:text-white capitalize transition-colors"
                        >
                            {platform}
                        </a>
                    ))}
                </div>
            </div>
            <div className="text-center text-zinc-600 text-sm mt-16">
                <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}. All Rights Reserved.</p>
            </div>
        </footer>
    );
}
