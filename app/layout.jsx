import localFont from 'next/font/local';
import Nav from '../components/Nav';
import { site } from '../data/profile';
import './globals.css';

const display = localFont({ src: './fonts/bricolage-grotesque-latin-wght-normal.woff2', variable: '--font-display', weight: '200 800' });
const body = localFont({ src: './fonts/instrument-sans-latin-wght-normal.woff2', variable: '--font-body', weight: '400 700' });

const description = 'Computer Science undergraduate at Amrita Vishwa Vidyapeetham working on backend systems and AI/ML. Projects, internship, publications and resume.';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Software Engineering, Backend & AI/ML`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: 'website', siteName: site.name, title: site.name, description },
};
export const viewport = { themeColor: '#090b14' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer><div className="wrap">© {new Date().getFullYear()} {site.name}</div></footer>
      </body>
    </html>
  );
}
