import { GoogleReCaptcha } from "@/_components/contact/GoogleReCaptcha";
import { metadata as siteMetadata } from "@/lib/metadata";
import { inter } from "@/lib/fonts";
import { Navbar } from "@/_components/navbar";
import { Footer } from "@/_components/footer";
import { CertificateModal } from "@/_components/CertificateModal";
import { ProjectModal } from "@/_components/portfolio/ProjectModal";
import { PageBackground } from "@/_components/PageBackground";
import "./globals.css";

export const metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.variable} antialiased relative min-h-screen`}
      >
        {/* Fondo fijo */}
        <PageBackground />

        {/* Contenido */}
        <GoogleReCaptcha>
          <Navbar />
          {children}
          <Footer />
          <CertificateModal />
          <ProjectModal />
        </GoogleReCaptcha>
      </body>
    </html>
  );
}
