import {  Mail, MessageCircle } from "lucide-react";
import { CONTACT, WHATSAPP_URL } from "@/lib/site";

type Props = {
    title?: string;
    description?: string;
};


const ComingSoon = ({ title, description }: Props) => (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-clay-600/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] text-navy-300/40 [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        </div>

        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-12 text-center sm:px-8">
            <Illustration />

            <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-navy-300/60 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
                <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Launching soon
            </span>

            <h1 className="mt-5  text-3xl font-semibold tracking-[-0.02em] max-w-2xl  text-title sm:text-5xl">
                {title ?? "Your documents, handled with care"}
            </h1>
            <p className="mt-4 max-w-4xl text-center text-lg leading-relaxed text-ink/70">
                {description ??
                    "Whether you're abroad or simply short on time, we can take care of your document requests in Rwanda on your behalf , from preparing the application to keeping you updated until it's ready. Our new website opens soon, and our team is already here to help."}
            </p>

            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                >
                    <MessageCircle className="h-4 w-4" /> Chat with us on WhatsApp
                </a>
                <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-300/60 bg-white px-6 py-3 text-sm font-semibold text-title transition hover:bg-navy-50"
                >
                    <Mail className="h-4 w-4" /> {CONTACT.email}
                </a>
            </div>
        </div>
        <p className="px-5 pb-8 text-center text-xs text-ink/45">© Diaspora vip Services · Kigali, Rwanda</p>
    </main>
);

// Documents with a check stamp, and a paper plane: requests handled from anywhere
const Illustration = () => (
    <div className="relative h-44 w-56 text-primary sm:h-52 sm:w-64" aria-hidden>
        <svg viewBox="0 0 224 176" className="h-full w-full" fill="none">
            <ellipse cx="112" cy="162" rx="78" ry="8" className="fill-navy-300/40" />
            <g className="origin-center animate-[float_4s_ease-in-out_infinite]">
                <rect x="40" y="26" width="92" height="118" rx="10" className="fill-white stroke-navy-300" strokeWidth="2" transform="rotate(-8 86 85)" />
            </g>
            <g className="animate-[float_4s_ease-in-out_infinite_.6s]">
                <rect x="78" y="18" width="100" height="128" rx="12" className="fill-white stroke-navy-300" strokeWidth="2" />
                <rect x="92" y="36" width="44" height="8" rx="4" className="fill-primary" />
                <rect x="92" y="54" width="72" height="6" rx="3" className="fill-navy-300/70" />
                <rect x="92" y="68" width="62" height="6" rx="3" className="fill-navy-300/70" />
                <rect x="92" y="82" width="70" height="6" rx="3" className="fill-navy-300/70" />
                <circle cx="146" cy="118" r="16" className="stroke-clay-600" strokeWidth="3" strokeDasharray="4 3" />
                <path d="M139 118l5 5 9-10" className="stroke-clay-600" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g className="animate-[float_3s_ease-in-out_infinite_.2s]">
                <path d="M168 38l34-14-10 34-8-12-16-8z" fill="currentColor" />
                <path d="M184 46l-4 10 4-2" fill="currentColor" />
                <path d="M200 66c10 14 8 34-6 46" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
            </g>
            <path d="M30 40v10M25 45h10" className="stroke-clay-600" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M200 120v8M196 124h8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
    </div>
);
export default ComingSoon;
