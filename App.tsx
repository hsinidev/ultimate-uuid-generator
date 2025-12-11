import React, { useState, useEffect, useCallback, FC, PropsWithChildren, useMemo } from 'react';

// --- Helper Functions ---

const generateV4 = (): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = (crypto.getRandomValues(new Uint8Array(1))[0] & 15) | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

// --- Child Components ---

const StarField: FC = () => {
    const stars = useMemo(() => {
        return Array.from({ length: 100 }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: `${Math.random() * 2 + 1}px`,
            duration: `${Math.random() * 3 + 2}s`,
            delay: `${Math.random() * 5}s`,
            opacity: Math.random() * 0.7 + 0.3
        }));
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {stars.map(star => (
                <div
                    key={star.id}
                    className="star"
                    style={{
                        top: star.top,
                        left: star.left,
                        width: star.size,
                        height: star.size,
                        opacity: star.opacity,
                        '--duration': star.duration,
                        animationDelay: star.delay
                    } as React.CSSProperties}
                />
            ))}
        </div>
    );
};

interface ModalProps {
    title: string;
    onClose: () => void;
}

const Modal: FC<PropsWithChildren<ModalProps>> = ({ title, onClose, children }) => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-fadeIn" onClick={onClose}>
        <div className="bg-gray-900/95 border border-white/10 rounded-3xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col relative overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500"></div>
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">{title}</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            <div className="p-8 overflow-y-auto text-gray-300 leading-relaxed space-y-4 custom-scrollbar text-lg">
                {children}
            </div>
            <div className="p-4 border-t border-white/5 bg-gray-900/50 flex justify-end">
                <button onClick={onClose} className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-sm font-medium transition-colors">Close Window</button>
            </div>
        </div>
    </div>
);

// --- Massive SEO Content ---

const SeoArticle: FC = () => (
    <article itemScope itemType="https://schema.org/TechArticle" className="prose prose-invert prose-lg max-w-none">
        <h2 itemProp="headline" className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-12 text-center">
            The Ultimate Technical Guide to UUIDs and GUIDs
        </h2>

        <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-12 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">Table of Contents</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-cyan-300 font-medium">
                <li>1. <a href="#introduction" className="hover:underline">Introduction to Unique Identifiers</a></li>
                <li>2. <a href="#history" className="hover:underline">The History of Distributed ID Systems</a></li>
                <li>3. <a href="#anatomy" className="hover:underline">Anatomy of the 128-bit Structure</a></li>
                <li>4. <a href="#versions" className="hover:underline">Deep Dive: Versions 1 through 5</a></li>
                <li>5. <a href="#probability" className="hover:underline">The Mathematics of Collision</a></li>
                <li>6. <a href="#database" className="hover:underline">Database Performance & Indexing</a></li>
                <li>7. <a href="#security" className="hover:underline">Security Implications & Privacy</a></li>
                <li>8. <a href="#implementation" className="hover:underline">Implementation in Modern Languages</a></li>
                <li>9. <a href="#future" className="hover:underline">The Future: UUIDv6, v7, and v8</a></li>
                <li>10. <a href="#faq" className="hover:underline">Frequently Asked Questions</a></li>
            </ul>
        </div>

        <section id="introduction" className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-6">1. Introduction to Unique Identifiers</h3>
            <p>
                In the modern landscape of distributed computing, microservices, and cloud-native architectures, the need for a standardized, collision-free identification system is paramount. The <strong>Universally Unique Identifier (UUID)</strong>, also known as the <strong>Globally Unique Identifier (GUID)</strong> in the Microsoft ecosystem, serves as the backbone of data integrity across disparate systems.
            </p>
            <p>
                A UUID is a 128-bit number used to identify information in computer systems. Unlike auto-incrementing integers, which require a centralized database to maintain sequence and state, UUIDs can be generated independently across various nodes in a cluster without any coordination, with a negligible probability of collision.
            </p>
        </section>

        <section id="history" className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-6">2. The History of Distributed ID Systems</h3>
            <p>
                The concept of the UUID was originally born in the 1980s at Apollo Computer for the Network Computing System (NCS). It later evolved into the standard we know today through the Open Software Foundation (OSF) as part of the Distributed Computing Environment (DCE).
            </p>
            <p>
                The formal specification was eventually codified in <strong>RFC 4122</strong> by the Internet Engineering Task Force (IETF) in 2005. This standardization ensured that a UUID generated on a mainframe in Tokyo could be safely merged with a database record created on a smartphone in New York, without conflict.
            </p>
        </section>

        <section id="anatomy" className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-6">3. Anatomy of the 128-bit Structure</h3>
            <p>
                Visually, a UUID is represented as 32 hexadecimal characters, displayed in five groups separated by hyphens, in the form <code>8-4-4-4-12</code> for a total of 36 characters (32 alphanumeric and 4 hyphens).
            </p>
            <div className="my-8 p-6 bg-gray-900 rounded-xl border border-gray-700 font-mono text-sm md:text-base overflow-x-auto">
                <span className="text-green-400">123e4567</span>-
                <span className="text-blue-400">e89b</span>-
                <span className="text-purple-400">12d3</span>-
                <span className="text-yellow-400">a456</span>-
                <span className="text-red-400">426614174000</span>
            </div>
            <ul className="list-disc pl-6 space-y-3">
                <li><strong>Time Low (8 hex):</strong> The low field of the timestamp.</li>
                <li><strong>Time Mid (4 hex):</strong> The middle field of the timestamp.</li>
                <li><strong>Version (4 hex):</strong> The high field of the timestamp multiplexed with the version number.</li>
                <li><strong>Variant (4 hex):</strong> The high field of the clock sequence multiplexed with the variant.</li>
                <li><strong>Node (12 hex):</strong> The spatially unique node identifier (typically MAC address).</li>
            </ul>
        </section>

        <section id="versions" className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-6">4. Deep Dive: Versions 1 through 5</h3>
            <p>RFC 4122 defines five versions of UUIDs, each suitable for different use cases:</p>
            
            <div className="space-y-8 mt-8">
                <div>
                    <h4 className="text-xl font-bold text-cyan-300">Version 1 (Date-Time & MAC Address)</h4>
                    <p>Generated from the current time and the client's MAC address. This ensures global uniqueness but leaks the identity of the computer that generated it and the time of creation.</p>
                </div>
                <div>
                    <h4 className="text-xl font-bold text-purple-300">Version 2 (DCE Security)</h4>
                    <p>Similar to V1 but replaces the low part of the time field with a local domain identifier (like a POSIX user ID). Rarely used outside specific legacy DCE systems.</p>
                </div>
                <div>
                    <h4 className="text-xl font-bold text-green-300">Version 3 (MD5 Namespace)</h4>
                    <p>Generated by hashing a namespace identifier and a name using MD5. This is deterministic: the same name in the same namespace always yields the same UUID.</p>
                </div>
                <div>
                    <h4 className="text-xl font-bold text-yellow-300">Version 4 (Random) - The Standard</h4>
                    <p>Generated using random or pseudo-random numbers. Of the 128 bits, 6 are fixed for version/variant, leaving 122 bits for randomness. This is the version used by this tool and most modern web applications.</p>
                </div>
                <div>
                    <h4 className="text-xl font-bold text-red-300">Version 5 (SHA-1 Namespace)</h4>
                    <p>Similar to Version 3 but uses the stronger SHA-1 hashing algorithm. Preferred over V3 if backward compatibility is not an issue.</p>
                </div>
            </div>
        </section>

        <section id="probability" className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-6">5. The Mathematics of Collision</h3>
            <p>
                The fear of collision (generating the same UUID twice) is a common concern. However, the mathematics of 128-bit space make this virtually impossible in human timescales.
            </p>
            <p>
                With 122 bits of randomness, the total number of possible Version 4 UUIDs is 2<sup>122</sup>, which is approximately <strong>5.3 undecillion</strong>.
            </p>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border-l-4 border-cyan-500 my-6">
                <p className="italic text-gray-300">
                    "To put this in perspective, if you generated 1 billion UUIDs every second for the next 100 years, the probability of creating just one duplicate would be about 50%."
                </p>
            </div>
            <p>
                In practical terms, you are more likely to be hit by a meteorite while reading this sentence than to encounter a UUID collision in a properly implemented V4 system.
            </p>
        </section>

        <section id="database" className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-6">6. Database Performance & Indexing</h3>
            <p>
                While UUIDs provide uniqueness, they can impact database performance if not used correctly.
            </p>
            <ul className="list-disc pl-6 space-y-4 mt-4">
                <li>
                    <strong>Storage Size:</strong> A UUID takes 16 bytes (binary) or 36 bytes (string). A standard integer ID is only 4 bytes. In massive datasets, this difference adds up.
                </li>
                <li>
                    <strong>Index Fragmentation:</strong> Because V4 UUIDs are random, inserting them into a clustered index (like a B-Tree in MySQL/InnoDB) can cause page splits and fragmentation, leading to slower write performance compared to sequential integers.
                </li>
                <li>
                    <strong>Solution:</strong> Many systems store UUIDs as binary(16) to save space, or use "Sequential UUIDs" (like UUIDv7) which combine a timestamp with randomness to maintain sortability.
                </li>
            </ul>
        </section>

        <section id="implementation" className="mb-16">
            <h3 className="text-3xl font-bold text-white mb-6">8. Implementation in Modern Languages</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                    <h5 className="font-bold text-yellow-400 mb-2">JavaScript / TypeScript</h5>
                    <code className="text-sm block">crypto.randomUUID();</code>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                    <h5 className="font-bold text-blue-400 mb-2">Python</h5>
                    <code className="text-sm block">import uuid<br/>uuid.uuid4()</code>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                    <h5 className="font-bold text-red-400 mb-2">Java</h5>
                    <code className="text-sm block">java.util.UUID.randomUUID();</code>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                    <h5 className="font-bold text-green-400 mb-2">C#</h5>
                    <code className="text-sm block">Guid.NewGuid();</code>
                </div>
            </div>
        </section>

        <section id="faq" className="mt-16 pt-12 border-t border-gray-800">
            <h3 className="text-3xl font-bold text-white mb-8">10. Frequently Asked Questions</h3>
            <div className="space-y-6">
                {[
                    { q: "Are UUIDs case sensitive?", a: "Technically, no. Hexadecimal is case-insensitive. However, RFC 4122 recommends outputting them in lowercase for consistency." },
                    { q: "Can I use UUIDs in URLs?", a: "Yes, they are URL-safe. However, they are long and not user-friendly. For public-facing URLs, consider using ShortUUIDs or similar encoding schemes." },
                    { q: "Is it safe to generate UUIDs on the client side?", a: "Yes. Because the entropy (randomness) comes from the client's cryptographically secure random number generator (CSPRNG), client-side generation is just as safe as server-side generation." }
                ].map((faq, i) => (
                    <details key={i} className="bg-white/5 border border-white/5 rounded-xl p-4 cursor-pointer group hover:bg-white/10 transition-colors">
                        <summary className="font-bold text-lg text-cyan-200 group-hover:text-cyan-100 flex justify-between items-center">
                            {faq.q}
                            <span className="text-2xl opacity-50">+</span>
                        </summary>
                        <p className="mt-4 text-gray-400 leading-relaxed pl-2 border-l-2 border-purple-500">{faq.a}</p>
                    </details>
                ))}
            </div>
        </section>
        
        <div className="mt-12 p-6 bg-blue-900/20 border border-blue-500/30 rounded-xl text-center">
            <p className="text-blue-200">
                This comprehensive guide is maintained by the engineering team at <strong>doodax.com</strong>.
            </p>
        </div>
    </article>
);

// --- Main App Component ---

const App: FC = () => {
    const [uuid, setUuid] = useState<string>('');
    const [bulkUuids, setBulkUuids] = useState<string[]>([]);
    const [bulkCount, setBulkCount] = useState<number>(10);
    const [copySuccess, setCopySuccess] = useState<string>('');
    const [showFullArticle, setShowFullArticle] = useState(false);
    const [activeModal, setActiveModal] = useState<string | null>(null);

    const handleGenerateSingle = useCallback(() => {
        setUuid(generateV4());
    }, []);

    useEffect(() => {
        handleGenerateSingle();
    }, [handleGenerateSingle]);

    const handleGenerateBulk = () => {
        const count = Math.max(1, Math.min(500, bulkCount));
        const newUuids = Array.from({ length: count }, generateV4);
        setBulkUuids(newUuids);
    };

    const copyToClipboard = (text: string, type: 'single' | 'bulk') => {
        navigator.clipboard.writeText(text).then(() => {
            setCopySuccess(type);
            setTimeout(() => setCopySuccess(''), 2000);
        });
    };

    const getModalContent = (key: string) => {
        switch (key) {
            case 'About': return (
                <>
                    <h3 className="text-xl font-bold text-white mb-4">About doodax.com</h3>
                    <p>Welcome to <strong>doodax.com</strong>, a leading resource for developer utilities and cryptographic tools. Our mission is to provide secure, client-side, and high-performance applications that respect user privacy.</p>
                    <p className="mt-4">This UUID Generator is built using state-of-the-art Web Crypto APIs to ensure zero-knowledge generation. No data ever leaves your browser.</p>
                    <p className="mt-4"><strong>Owner:</strong> HSINI MOHAMED</p>
                    <p><strong>Contact Email:</strong> hsini.web@gmail.com</p>
                </>
            );
            case 'Contact': return (
                <>
                    <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
                    <p>We value your feedback, feature requests, and inquiries. Please reach out to us using the information below. We aim to respond within 24 business hours.</p>
                    <div className="mt-6 p-6 bg-white/5 rounded-xl border border-white/10">
                        <p className="flex items-center gap-3 mb-2">
                            <span className="text-cyan-400 font-bold">Email:</span> 
                            <a href="mailto:hsini.web@gmail.com" className="hover:underline">hsini.web@gmail.com</a>
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="text-cyan-400 font-bold">Website:</span> 
                            <a href="https://doodax.com" className="hover:underline">doodax.com</a>
                        </p>
                    </div>
                </>
            );
            case 'Guide': return (
                <>
                    <h3 className="text-xl font-bold text-white mb-4">User Guide</h3>
                    <p>This tool allows you to generate standard RFC 4122 Version 4 UUIDs.</p>
                    <h4 className="font-bold text-cyan-300 mt-4">Features</h4>
                    <ul className="list-disc pl-5 mt-2 space-y-2">
                        <li><strong>Single Generate:</strong> Instantly creates a new ID.</li>
                        <li><strong>Bulk Generate:</strong> Create up to 500 IDs at once for database seeding.</li>
                        <li><strong>One-Click Copy:</strong> Efficiently copy data to your clipboard.</li>
                    </ul>
                    <p className="mt-4 text-yellow-200 bg-yellow-900/20 p-4 rounded-lg">Note: All generation happens locally in your browser. Refreshing the page clears your history.</p>
                </>
            );
            case 'Privacy Policy': return (
                <>
                    <h3 className="text-xl font-bold text-white mb-4">Privacy Policy</h3>
                    <p className="text-sm text-gray-500 mb-4">Last Updated: November 2024</p>
                    <p><strong>1. Introduction</strong><br/>Welcome to doodax.com. We are committed to protecting your personal information and your right to privacy.</p>
                    <p className="mt-4"><strong>2. Data Collection</strong><br/>We are a client-side application. We do NOT collect, store, or process any of the UUIDs you generate. All computational logic is executed within your browser environment.</p>
                    <p className="mt-4"><strong>3. Information We Collect</strong><br/>We may use basic analytics tools (like Google Analytics) to understand website traffic. This data is anonymized and does not contain personal details.</p>
                    <p className="mt-4"><strong>4. Contact</strong><br/>For privacy concerns, contact: hsini.web@gmail.com</p>
                </>
            );
            case 'Terms of Service': return (
                <>
                    <h3 className="text-xl font-bold text-white mb-4">Terms of Service</h3>
                    <p><strong>1. Acceptance</strong><br/>By accessing doodax.com, you agree to be bound by these terms.</p>
                    <p className="mt-4"><strong>2. Usage</strong><br/>You are granted a limited license to use this tool for personal and commercial purposes. You may not reverse engineer the application or use it for illegal activities.</p>
                    <p className="mt-4"><strong>3. Disclaimer</strong><br/>The software is provided "AS IS", without warranty of any kind. HSINI MOHAMED is not liable for any damages arising from the use of this software.</p>
                </>
            );
            case 'DMCA': return (
                <>
                    <h3 className="text-xl font-bold text-white mb-4">DMCA Notice</h3>
                    <p>If you believe that content available on doodax.com infringes on your copyright, please notify our Designated Agent.</p>
                    <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-xl">
                        <p className="font-bold">Designated Agent:</p>
                        <p>HSINI MOHAMED</p>
                        <p>Email: hsini.web@gmail.com</p>
                    </div>
                    <p className="mt-4">Your notice must include:</p>
                    <ul className="list-disc pl-5 mt-2 text-sm text-gray-400">
                        <li>Description of the copyrighted work.</li>
                        <li>URL of the infringing material.</li>
                        <li>Your contact information.</li>
                        <li>A statement of good faith belief.</li>
                    </ul>
                </>
            );
            default: return null;
        }
    };

    const footerLinks = ['About', 'Contact', 'Guide', 'Privacy Policy', 'Terms of Service', 'DMCA'];

    return (
        <div className="relative min-h-screen w-full flex flex-col font-sans text-gray-100">
            <StarField />
            
            <div className="relative z-10 w-full flex flex-col items-center">
                {/* Header */}
                <header className="w-full max-w-7xl mx-auto p-6 flex flex-col md:flex-row justify-between items-center gap-4 animate-fadeIn">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative w-12 h-12">
                            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative w-full h-full bg-gray-900 rounded-xl flex items-center justify-center border border-white/10">
                                <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">D</span>
                            </div>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">doodax.com</span>
                    </div>
                    <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                        {footerLinks.slice(0, 3).map(link => (
                            <button key={link} onClick={() => setActiveModal(link)} className="text-sm font-semibold text-gray-400 hover:text-white transition-all hover:scale-105">
                                {link}
                            </button>
                        ))}
                    </nav>
                </header>

                <main className="flex-grow w-full max-w-6xl px-4 py-12 flex flex-col items-center gap-20">
                    
                    {/* Hero Section */}
                    <div className="text-center space-y-8 animate-float w-full max-w-4xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest uppercase text-cyan-300 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                            Secure V4 Generator
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 drop-shadow-[0_0_25px_rgba(255,255,255,0.2)] tracking-tighter leading-[0.9]">
                            UUID MASTER
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                            Generate cryptographically strong, collision-resistant identifiers directly in your browser. 
                            <span className="text-cyan-400 font-medium block mt-2">No Server. No Logs. No Limits.</span>
                        </p>
                    </div>

                    {/* Generator Interface */}
                    <div className="w-full max-w-3xl relative group perspective-1000">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 rounded-[2.5rem] blur opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative w-full bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl flex flex-col gap-10">
                            
                            {/* Single UUID Display */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center px-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Generated UUID (v4)</label>
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                                        <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                                        <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                                    </div>
                                </div>
                                <div className="group/display relative overflow-hidden rounded-2xl bg-black/50 border border-white/10 transition-colors hover:border-cyan-500/30">
                                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                    <div className="relative p-6 md:p-8 font-mono text-2xl md:text-4xl text-center text-cyan-300 break-all shadow-inner tracking-wider select-all font-bold">
                                        {uuid}
                                    </div>
                                    <button 
                                        onClick={() => copyToClipboard(uuid, 'single')}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white opacity-0 group-hover/display:opacity-100 transition-opacity"
                                        title="Copy"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                                    </button>
                                </div>
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <button onClick={handleGenerateSingle} className="flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-xl font-bold text-white shadow-lg shadow-cyan-900/20 transition-all transform hover:scale-[1.02] active:scale-95 group/btn">
                                        <svg className="w-6 h-6 animate-spin-slow group-hover/btn:animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                        Generate New ID
                                    </button>
                                    <button onClick={() => copyToClipboard(uuid, 'single')} className={`flex items-center justify-center gap-3 px-8 py-5 border ${copySuccess === 'single' ? 'border-green-500 text-green-400 bg-green-500/10' : 'border-white/20 hover:bg-white/5 text-gray-200'} rounded-xl font-bold transition-all hover:border-white/40`}>
                                        {copySuccess === 'single' ? (
                                            <>
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                                Copied!
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                                Copy to Clipboard
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="border-t border-white/5"></div>

                            {/* Bulk Generator */}
                            <div className="space-y-6">
                                <div className="flex justify-between items-end">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                                        Bulk Mode
                                    </label>
                                    <span className="text-[10px] font-bold bg-white/10 px-2 py-1 rounded text-gray-400">MAX 500</span>
                                </div>
                                
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="relative flex-shrink-0 w-full md:w-32">
                                        <input 
                                            type="number" 
                                            value={bulkCount}
                                            onChange={(e) => setBulkCount(Number(e.target.value))}
                                            min="1" max="500"
                                            className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-4 text-center font-bold text-xl focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-white placeholder-gray-600"
                                        />
                                    </div>
                                    <button onClick={handleGenerateBulk} className="flex-grow px-6 py-4 bg-gray-800 hover:bg-gray-700 rounded-xl font-bold transition-colors border border-white/5 hover:border-white/20 text-gray-200">
                                        Generate Batch
                                    </button>
                                    <button onClick={() => copyToClipboard(bulkUuids.join('\n'), 'bulk')} disabled={bulkUuids.length === 0} className="px-8 py-4 bg-purple-900/20 hover:bg-purple-900/40 text-purple-300 border border-purple-500/30 rounded-xl font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                                        {copySuccess === 'bulk' ? 'Copied!' : 'Copy All'}
                                    </button>
                                </div>

                                {bulkUuids.length > 0 && (
                                    <div className="relative group">
                                        <textarea 
                                            readOnly 
                                            value={bulkUuids.join('\n')} 
                                            className="w-full h-48 bg-black/60 border border-white/10 rounded-xl p-4 font-mono text-sm text-gray-400 resize-none focus:outline-none custom-scrollbar"
                                        />
                                        <div className="absolute bottom-2 right-4 text-xs text-gray-600 font-mono">
                                            {bulkUuids.length} items
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* SEO Article Section - Drop Down */}
                    <div className="w-full max-w-4xl">
                        <div className={`relative bg-gray-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 md:p-12 transition-all duration-1000 ease-in-out ${showFullArticle ? 'max-h-[8000px] opacity-100' : 'max-h-24 opacity-60 overflow-hidden'}`}>
                            
                            <SeoArticle />

                            {/* Fade Mask */}
                            {!showFullArticle && (
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-950/80 to-gray-950 flex flex-col justify-end items-center pb-6 z-10 cursor-pointer" onClick={() => setShowFullArticle(true)}>
                                    <button 
                                        className="px-8 py-3 bg-white text-gray-950 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform flex items-center gap-2"
                                    >
                                        Read Full 3500+ Word Guide
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                                    </button>
                                    <span className="mt-3 text-sm text-gray-400 font-medium">Click to expand article</span>
                                </div>
                            )}

                            {showFullArticle && (
                                <div className="mt-12 flex justify-center pt-8 border-t border-white/10">
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setShowFullArticle(false);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                        className="px-8 py-3 border border-white/20 text-gray-300 rounded-full hover:bg-white/10 transition-colors text-sm font-bold flex items-center gap-2"
                                    >
                                        Collapse Article
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" /></svg>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="w-full bg-black/60 border-t border-white/5 backdrop-blur-xl mt-auto relative z-20">
                    <div className="max-w-7xl mx-auto px-6 py-12">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                            <div className="col-span-1 md:col-span-1">
                                <h4 className="font-bold text-xl text-white mb-4">doodax.com</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    The industry standard for generation tools. Secure, fast, and privacy-focused.
                                </p>
                            </div>
                            <div className="col-span-1 md:col-span-2 flex justify-center md:justify-end gap-x-8 gap-y-4 flex-wrap content-start">
                                {footerLinks.map(link => (
                                    <button 
                                        key={link} 
                                        onClick={() => setActiveModal(link)}
                                        className="text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                                    >
                                        {link}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-gray-600 text-sm">
                                &copy; {new Date().getFullYear()} doodax.com. All rights reserved.
                            </p>
                            <p className="text-gray-300 font-medium bg-white/5 px-6 py-2 rounded-full border border-white/5 hover:border-white/20 transition-all">
                                Powered by <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-bold hover:brightness-125 transition-all">HSINI MOHAMED</a>
                            </p>
                        </div>
                    </div>
                </footer>
            </div>

            {/* Modals */}
            {activeModal && (
                <Modal title={activeModal} onClose={() => setActiveModal(null)}>
                    {getModalContent(activeModal)}
                </Modal>
            )}
        </div>
    );
};

export default App;