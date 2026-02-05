import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Home() {
  return (
    <main className="page">
      <Header />

      <section className="summary">
        <p className="summary__text">
          Software Engineer with 4+ years of experience building secure,
          high-performance payment and transaction systems in regulated
          environments. Strong background in TypeScript, React, and distributed
          systems, with a proven ability to design fault-tolerant architectures,
          optimize system reliability, and deliver complex features end-to-end.
        </p>
      </section>

      <Footer />
    </main>
  );
}
