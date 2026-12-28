const website = "https://lapline.jashangarg.in"

export const metadata = {
    title: "LAPLINE | WhatsApp automation and software development",
    alternates: { canonical: website + "/" },
    description: "LAPLINE builds booking websites, WhatsApp automation and customer management software for local businesses in India.",
}

export default function Lapline() {
    return (
        <main className="min-h-screen bg-[#f9faf4] px-6 py-14 text-[#193429]">
            <article className="mx-auto max-w-3xl space-y-9">
                <a href="/" className="underline underline-offset-4">Jashan Garg</a>
                <header className="space-y-5">
                    <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">LAPLINE</h1>
                    <p>Legal business name: LAPLINE</p>
                    <p className="text-xl leading-relaxed">
                        LAPLINE is a sole proprietorship operated by Jashan Garg.
                        We build websites, WhatsApp booking tools and customer management software for local businesses.
                    </p>
                </header>
                <section className="space-y-3">
                    <h2 className="text-2xl font-semibold">How a gym uses Lapline</h2>
                    <p>A visitor can ask about prices on WhatsApp, choose a trial slot and move the booking.
                        The front desk can take over a conversation and record attendance or a paid membership.
                        Customers choose whether to receive marketing messages and can opt out by replying STOP.</p>
                </section>
                <section className="space-y-2">
                    <h2 className="text-2xl font-semibold">Registered business address</h2>
                    <address className="not-italic"><strong>LAPLINE</strong><br />MCB-Z-6-06596, Street No. 20<br />Bathinda, Punjab 151001, India</address>
                    <p className="flex flex-wrap gap-x-6 underline underline-offset-4"><a href="tel:+916284706101">+91 62847 06101</a><a href="mailto:jashangarg961@gmail.com">jashangarg961@gmail.com</a></p>
                    <a className="block underline underline-offset-4" href={website}>LAPLINE business website</a>
                </section>
                <nav aria-label="LAPLINE business links" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#c9d6ce] pt-5 underline underline-offset-4">
                    <a href={website + "/contact"}>Business address and contact</a>
                    <a href={website + "/privacy"}>Privacy policy</a>
                    <a href={website + "/terms"}>Terms of service</a>
                    <a href={website + "/data-deletion"}>Data deletion</a>
                </nav>
            </article>
        </main>
    )
}
