const website = "https://lapline.jashangarg.in"

export const metadata = {
    title: "LAPLINE | WhatsApp automation and software development",
    description: "LAPLINE builds booking websites, WhatsApp automation and customer management software for local businesses in India.",
}

export default function Lapline() {
    return (
        <main className="min-h-screen bg-[#f9faf4] px-6 py-14 text-[#193429]">
            <article className="mx-auto max-w-3xl space-y-9">
                <a href="/" className="underline underline-offset-4">Jashan Garg</a>
                <header className="space-y-5">
                    <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">LAPLINE</h1>
                    <p className="text-xl leading-relaxed">
                        I run LAPLINE, a software development and business automation firm based in Bathinda, Punjab, India.
                        We build websites, WhatsApp booking tools and customer management software for local businesses.
                    </p>
                </header>
                <section className="space-y-3">
                    <h2 className="text-2xl font-semibold">How a gym uses Lapline</h2>
                    <p>A visitor can ask about prices on WhatsApp, choose a trial slot and move the booking.
                        The front desk can take over a conversation and record attendance or a paid membership.
                        Customers choose whether to receive marketing messages and can opt out by replying STOP.</p>
                </section>
                <nav aria-label="LAPLINE business links" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#c9d6ce] pt-5 underline underline-offset-4">
                    <a href={website}>Visit Lapline</a>
                    <a href={website + "/contact"}>Business address and contact</a>
                    <a href={website + "/privacy"}>Privacy policy</a>
                    <a href={website + "/terms"}>Terms of service</a>
                    <a href={website + "/data-deletion"}>Data deletion</a>
                </nav>
            </article>
        </main>
    )
}
