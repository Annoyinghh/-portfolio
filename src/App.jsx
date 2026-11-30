import { useEffect } from 'react';
import Chrome from './components/Chrome.jsx';
import Cover from './components/Cover.jsx';
import Experience from './components/Experience.jsx';
import Works from './components/Works.jsx';
import { Archive, Colophon, Stack } from './components/Closing.jsx';

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.in = 'true';
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#works">跳到目录</a>
      <Chrome />
      <main className="book">
        <Cover />
        <Experience />
        <Works />
        <Stack />
        <Archive />
        <Colophon />
      </main>
    </>
  );
}
