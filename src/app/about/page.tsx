import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function AboutPage() {
  return (
    <main className="page">
      <Header />

      <section className="summary">
        <p className="summary__text">
        Hi, I’m Justin, a software engineer based in Vancouver, BC. I currently work on the Customer Portal and Applications team at ICBC. My interests span across software development, with a recent focus on building and exploring AI-powered tools. Outside of work, I enjoy long-distance running and volleyball.
        </p>
      </section>

      <Footer />
    </main>
  );
}
