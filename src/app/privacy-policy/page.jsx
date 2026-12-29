"use client"

import React, { useState } from 'react';

const PrivacyPolicyPage = () => {
    const [lang, setLang] = useState('en'); // 'en' or 'bn'

    const styles = {
        page: {
            minHeight: '100vh',
            backgroundColor: '#f8fafc',
            color: '#1e293b',
            fontFamily: '"Inter", "Segoe UI", "Nirmala UI", sans-serif',
            lineHeight: 1.7,
            paddingBottom: '60px',
        },
        header: {
            background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #312e81 100%)',
            color: '#ffffff',
            padding: '48px 20px 40px',
            textAlign: 'center',
            borderBottom: '4px solid #6366f1',
        },
        badge: {
            display: 'inline-block',
            backgroundColor: 'rgba(99, 102, 241, 0.25)',
            border: '1px solid #818cf8',
            color: '#e0e7ff',
            padding: '4px 14px',
            borderRadius: '999px',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.5px',
            marginBottom: '14px',
        },
        title: {
            fontSize: 'clamp(26px, 4vw, 38px)',
            fontWeight: 800,
            margin: '0 0 10px',
            letterSpacing: '-0.5px',
        },
        subtitle: {
            fontSize: '15px',
            color: '#cbd5e1',
            maxWidth: '640px',
            margin: '0 auto 20px',
        },
        langToggle: {
            display: 'inline-flex',
            backgroundColor: 'rgba(255,255,255,0.12)',
            borderRadius: '999px',
            padding: '4px',
            gap: '4px',
            marginTop: '8px',
        },
        langBtn: (active) => ({
            padding: '6px 16px',
            borderRadius: '999px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: 600,
            transition: 'all 0.2s',
            backgroundColor: active ? '#6366f1' : 'transparent',
            color: active ? '#ffffff' : '#cbd5e1',
        }),
        container: {
            maxWidth: '860px',
            margin: '-24px auto 0',
            padding: '0 16px',
            position: 'relative',
        },
        card: {
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.08)',
            padding: 'clamp(20px, 4vw, 44px)',
            border: '1px solid #e2e8f0',
        },
        metaBar: {
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '10px',
            paddingBottom: '18px',
            marginBottom: '28px',
            borderBottom: '1px solid #e2e8f0',
            fontSize: '14px',
            color: '#64748b',
        },
        section: {
            marginBottom: '28px',
        },
        h2: {
            fontSize: '19px',
            fontWeight: 700,
            color: '#0f172a',
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
        },
        p: {
            fontSize: '15px',
            color: '#334155',
            margin: '0 0 12px',
        },
        ul: {
            margin: '8px 0 12px',
            paddingLeft: '22px',
            fontSize: '15px',
            color: '#334155',
        },
        li: {
            marginBottom: '6px',
        },
        highlightBox: {
            backgroundColor: '#eef2ff',
            borderLeft: '4px solid #6366f1',
            padding: '14px 18px',
            borderRadius: '8px',
            fontSize: '14.5px',
            color: '#1e1b4b',
            margin: '14px 0',
        },
        warningBox: {
            backgroundColor: '#fff7ed',
            borderLeft: '4px solid #f97316',
            padding: '14px 18px',
            borderRadius: '8px',
            fontSize: '14.5px',
            color: '#7c2d12',
            margin: '14px 0',
        },
        footer: {
            textAlign: 'center',
            marginTop: '36px',
            paddingTop: '20px',
            borderTop: '1px solid #e2e8f0',
            fontSize: '14px',
            color: '#64748b',
        },
        link: {
            color: '#4f46e5',
            fontWeight: 600,
            textDecoration: 'none',
        },
    };

    const content = {
        en: {
            badge: 'Official Legal Document',
            title: 'Privacy Policy',
            subtitle: 'Bangla Mind Tricks — Messenger AI Assistant & Digital Psychology Books',
            updated: 'Last Updated: December 2026',
            app: 'App / Page: Bangla Mind Tricks',
            effective: 'Effective Date: Immediate upon publication',
            sections: [
                {
                    heading: '1. Introduction',
                    body: (
                        <>
                            <p>
                                Welcome to <strong>Bangla Mind Tricks</strong>. This Privacy Policy explains how we collect, use, store, and protect your information when you interact with our Facebook Page, Messenger AI Assistant, and digital PDF book services.
                            </p>
                            <p>
                                By messaging our Facebook Page or purchasing our digital products, you agree to the practices described in this policy.
                            </p>
                        </>
                    ),
                },
                {
                    heading: '2. Information We Collect',
                    body: (
                        <>
                            <p>When you interact with our Messenger automation, we may collect the following information:</p>
                            <ul>
                                <li><strong>Messenger Identifiers:</strong> Your Page-Scoped User ID (PSID) and public profile details provided via Facebook Messenger API.</li>
                                <li><strong>Message Content:</strong> Messages, questions, or keywords you send to our Page so our AI Assistant can respond accurately.</li>
                                <li><strong>Order & Payment Details:</strong> Transaction reference numbers, sender numbers, or screenshots you voluntarily provide during bKash/Nagad book purchases.</li>
                                <li><strong>Delivery Information:</strong> The Messenger chat or email/contact details used to deliver your digital PDF books.</li>
                            </ul>
                        </>
                    ),
                },
                {
                    heading: '3. How We Use Your Information',
                    body: (
                        <>
                            <ul>
                                <li>To provide automated AI replies for psychology tricks, personal growth guidance, and book recommendations.</li>
                                <li>To verify payments, confirm orders, and deliver purchased PDF eBooks (e.g., <em>Decode Her Mind</em>, <em>Power Without Noise</em>, <em>The Observer's Mind</em>).</li>
                                <li>To maintain conversation context using temporary session memory and prevent duplicate/looping messages.</li>
                                <li>To improve customer support and platform reliability.</li>
                            </ul>
                        </>
                    ),
                },
                {
                    heading: '4. AI Processing & Third-Party Services',
                    body: (
                        <>
                            <p>To operate our Messenger automation efficiently, your messages may be processed through trusted third-party infrastructure:</p>
                            <ul>
                                <li><strong>Meta Messenger Platform:</strong> For sending and receiving messages via Webhooks.</li>
                                <li><strong>Google Gemini API:</strong> For generating contextual AI responses.</li>
                                <li><strong>n8n & Google Sheets:</strong> For workflow automation and checking product/store status.</li>
                                <li><strong>bKash / Nagad:</strong> For manual/automated payment verification.</li>
                            </ul>
                            <div style={styles.highlightBox}>
                                <strong>AI Disclosure:</strong> Your messages are processed in real time by an AI model solely to generate a reply. We do not sell your personal data, and we do not use your private messages for public profiling.
                            </div>
                        </>
                    ),
                },
                {
                    heading: '5. Data Sharing & Security',
                    body: (
                        <p>
                            We do <strong>not</strong> sell, rent, or trade your personal information to third parties. Data is transmitted over encrypted HTTPS connections and stored only as long as necessary to fulfill orders, comply with legal obligations, or resolve disputes.
                        </p>
                    ),
                },
                {
                    heading: '6. Data Retention & Deletion Requests',
                    body: (
                        <>
                            <p>You have full control over your data. You may request deletion of your conversation history or stored order data at any time.</p>
                            <div style={styles.warningBox}>
                                <strong>How to Delete Your Data:</strong> Send a message to our Facebook Page with the text <strong>"Delete My Data"</strong>, or contact us at the email below. We will process your deletion request within 7 business days.
                            </div>
                        </>
                    ),
                },
                {
                    heading: '7. Children’s Privacy & Sensitive Content',
                    body: (
                        <p>
                            Our Page provides educational psychology and personal growth content. It is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a minor, please use our services under parental guidance.
                        </p>
                    ),
                },
                {
                    heading: '8. Changes to This Policy',
                    body: (
                        <p>
                            We may update this Privacy Policy from time to time to reflect changes in our automation or legal requirements. Any changes will be posted on this page with an updated effective date.
                        </p>
                    ),
                },
            ],
            contactHeading: '9. Contact Us',
            contactText: 'If you have any questions regarding this Privacy Policy or your data, please contact us:',
            pageLabel: 'Facebook Page:',
            pageVal: 'Bangla Mind Tricks',
            emailLabel: 'Support Email:',
            emailVal: 'support@banglamindtricks.com',
            footer: '© 2026 Bangla Mind Tricks. All rights reserved.',
        },
        bn: {
            badge: 'অফিসিয়াল প্রাইভেসি ডকুমেন্ট',
            title: 'প্রাইভেসি পলিসি (গোপনীয়তা নীতি)',
            subtitle: 'বাংলা মাইন্ড ট্রিকস — মেসেঞ্জার এআই অ্যাসিস্ট্যান্ট ও ডিজিটাল সাইকোলজি বই',
            updated: 'সর্বশেষ আপডেট: ডিসেম্বর ২০২৬',
            app: 'অ্যাপ / পেজ: Bangla Mind Tricks',
            effective: 'কার্যকর তারিখ: প্রকাশের সাথে সাথে',
            sections: [
                {
                    heading: '১. ভূমিকা',
                    body: (
                        <>
                            <p>
                                <strong>Bangla Mind Tricks</strong>-এ আপনাকে স্বাগতম। এই প্রাইভেসি পলিসিতে আমরা ব্যাখ্যা করেছি—আপনি যখন আমাদের ফেসবুক পেজ, মেসেঞ্জার এআই অ্যাসিস্ট্যান্ট বা ডিজিটাল পিডিএফ বইয়ের সেবা ব্যবহার করেন, তখন আমরা কীভাবে আপনার তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত রাখি।
                            </p>
                            <p>
                                আমাদের পেজে মেসেজ পাঠানো বা বই কেনার মাধ্যমে আপনি এই নীতিমালার শর্তাবলিতে সম্মতি দিচ্ছেন।
                            </p>
                        </>
                    ),
                },
                {
                    heading: '২. আমরা কী কী তথ্য সংগ্রহ করি',
                    body: (
                        <>
                            <p>মেসেঞ্জার অটোমেশন ব্যবহারের সময় আমরা নিম্নলিখিত তথ্যগুলো সংগ্রহ করতে পারি:</p>
                            <ul>
                                <li><strong>মেসেঞ্জার আইডি (PSID):</strong> ফেসবুক মেসেঞ্জার এপিআইয়ের মাধ্যমে প্রাপ্ত আপনার পেজ-স্কোপড ইউজার আইডি ও প্রোফাইল তথ্য।</li>
                                <li><strong>মেসেজের বিষয়বস্তু:</strong> আপনি আমাদের এআই অ্যাসিস্ট্যান্টকে যে প্রশ্ন বা মেসেজ পাঠান, সঠিক রিপ্লাই দেওয়ার জন্য তা প্রসেস করা হয়।</li>
                                <li><strong>অর্ডার ও পেমেন্ট তথ্য:</strong> বই কেনার সময় বিকাশ/নগদে পেমেন্ট করার পর আপনি যে ট্রানজেকশন আইডি বা নম্বর willingly প্রদান করেন।</li>
                                <li><strong>ডেলিভারি তথ্য:</strong> পিডিএফ বই পাঠানোর জন্য আপনার মেসেঞ্জার চ্যাট বা যোগাযোগের মাধ্যম।</li>
                            </ul>
                        </>
                    ),
                },
                {
                    heading: '৩. তথ্যের ব্যবহার',
                    body: (
                        <>
                            <ul>
                                <li>সাইকোলজি ট্রিকস, পার্সোনাল গ্রোথ টিপস ও বই সংক্রান্ত স্বয়ংক্রিয় রিপ্লাই প্রদান করতে।</li>
                                <li>পেমেন্ট যাচাই, অর্ডার নিশ্চিতকরণ এবং কেনা পিডিএফ বই (<em>Decode Her Mind</em>, <em>Power Without Noise</em>, <em>The Observer&apos;s Mind</em>) ডেলিভারি করতে।</li>
                                <li>চ্যাটের ধারাবাহিকতা রক্ষা এবং একই মেসেজের একাধিক অটো-রিপ্লাই প্রতিরোধ করতে।</li>
                                <li>কাস্টমার সাপোর্ট ও সার্ভিসের মান উন্নয়ন করতে।</li>
                            </ul>
                        </>
                    ),
                },
                {
                    heading: '৪. এআই প্রসেসিং ও থার্ড-পার্টি সার্ভিস',
                    body: (
                        <>
                            <p>আমাদের অটোমেশন সচল রাখতে আপনার মেসেজ নিম্নলিখিত নিরাপদ থার্ড-পার্টি টুলের মাধ্যমে প্রসেস হতে পারে:</p>
                            <ul>
                                <li><strong>Meta Messenger Platform:</strong> ওয়েবহুকের মাধ্যমে মেসেজ গ্রহণ ও প্রেরণ।</li>
                                <li><strong>Google Gemini API:</strong> এআই রিপ্লাই তৈরি করার জন্য।</li>
                                <li><strong>n8n ও Google Sheets:</strong> ওয়ার্কফ্লো অটোমেশন ও বইয়ের স্টক/দাম যাচাইয়ের জন্য।</li>
                                <li><strong>bKash / Nagad:</strong> পেমেন্ট যাচাইয়ের জন্য।</li>
                            </ul>
                            <div style={styles.highlightBox}>
                                <strong>এআই নোটিশ:</strong> আপনার মেসেজ শুধুমাত্র উত্তর তৈরির উদ্দেশ্যেই এআই মডেলে প্রসেস করা হয়। আমরা আপনার ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি করি না।
                            </div>
                        </>
                    ),
                },
                {
                    heading: '৫. তথ্য শেয়ার ও নিরাপত্তা',
                    body: (
                        <p>
                            আমরা আপনার ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে <strong>বিক্রি, ভাড়া বা শেয়ার করি না</strong>। সব তথ্য এনক্রিপ্টেড HTTPS সংযোগের মাধ্যমে আদান-প্রদান হয় এবং অর্ডার সম্পন্ন বা আইনি প্রয়োজন পূরণের প্রয়োজন হলেই সংরক্ষণ করা হয়।
                        </p>
                    ),
                },
                {
                    heading: '৬. তথ্য মুছে ফেলার অনুরোধ (Data Deletion)',
                    body: (
                        <>
                            <p>আপনার তথ্য মুছে ফেলার সম্পূর্ণ অধিকার আপনার রয়েছে। যেকোনো সময় আপনি আপনার চ্যাট হিস্ট্রি বা অর্ডার তথ্য মুছে ফেলার অনুরোধ করতে পারেন।</p>
                            <div style={styles.warningBox}>
                                <strong>কীভাবে তথ্য মুছবেন:</strong> আমাদের ফেসবুক পেজে <strong>&quot;Delete My Data&quot;</strong> লিখে মেসেজ পাঠান, অথবা নিচের ইমেইলে যোগাযোগ করুন। আমরা ৭ কার্যদিবসের মধ্যে আপনার তথ্য মুছে ফেলব।
                            </div>
                        </>
                    ),
                },
                {
                    heading: '৭. শিশুদের গোপনীয়তা ও কনটেন্ট নীতি',
                    body: (
                        <p>
                            আমাদের পেজটি সাইকোলজি ও পার্সোনাল গ্রোথ শিক্ষামূলক কনটেন্ট 제공 করে, যা ১৩ বছরের কম বয়সী শিশুদের জন্য নির্ধারিত নয়। আমরা ১৩ বছরের কম বয়সীদের কাছ থেকে সচেতনভাবে কোনো তথ্য সংগ্রহ করি না।
                        </p>
                    ),
                },
                {
                    heading: '৮. নীতিমালার পরিবর্তন',
                    body: (
                        <p>
                            প্রয়োজন অনুযায়ী আমরা এই প্রাইভেসি পলিসি হালনাগাদ করতে পারি। কোনো পরিবর্তন হলে এই পেজেই আপডেটেড তারিখসহ তা প্রকাশ করা হবে।
                        </p>
                    ),
                },
            ],
            contactHeading: '৯. যোগাযোগ',
            contactText: 'এই প্রাইভেসি পলিসি বা আপনার তথ্য সম্পর্কে কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করুন:',
            pageLabel: 'ফেসবুক পেজ:',
            pageVal: 'Bangla Mind Tricks',
            emailLabel: 'সাপোর্ট ইমেইল:',
            emailVal: 'support@banglamindtricks.com',
            footer: '© ২০২৬ Bangla Mind Tricks। সর্বস্বত্ব সংরক্ষিত।',
        },
    };

    const t = content[lang];

    return (
        <div style={styles.page}>
            <header style={styles.header}>
                <div style={styles.badge}>{t.badge}</div>
                <h1 style={styles.title}>{t.title}</h1>
                <p style={styles.subtitle}>{t.subtitle}</p>

                <div style={styles.langToggle}>
                    <button
                        type="button"
                        style={styles.langBtn(lang === 'en')}
                        onClick={() => setLang('en')}
                    >
                        English
                    </button>
                    <button
                        type="button"
                        style={styles.langBtn(lang === 'bn')}
                        onClick={() => setLang('bn')}
                    >
                        বাংলা
                    </button>
                </div>
            </header>

            <main style={styles.container}>
                <div style={styles.card}>
                    <div style={styles.metaBar}>
                        <span><strong>{t.app}</strong></span>
                        <span>{t.updated}</span>
                        <span>{t.effective}</span>
                    </div>

                    {t.sections.map((sec, idx) => (
                        <section key={idx} style={styles.section}>
                            <h2 style={styles.h2}>{sec.heading}</h2>
                            {sec.body}
                        </section>
                    ))}

                    <section style={styles.section}>
                        <h2 style={styles.h2}>{t.contactHeading}</h2>
                        <p style={styles.p}>{t.contactText}</p>
                        <ul style={styles.ul}>
                            <li style={styles.li}>
                                <strong>{t.pageLabel}</strong> {t.pageVal}
                            </li>
                            <li style={styles.li}>
                                <strong>{t.emailLabel}</strong>{' '}
                                <a href={`mailto:${t.emailVal}`} style={styles.link}>
                                    {t.emailVal}
                                </a>
                            </li>
                        </ul>
                    </section>

                    <footer style={styles.footer}>{t.footer}</footer>
                </div>
            </main>
        </div>
    );
};

export default PrivacyPolicyPage;