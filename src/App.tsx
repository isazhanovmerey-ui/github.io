import { Header, Hero } from '@/components/Header';
import { About, Skills, Projects } from '@/components/Sections';
import { Contacts, Footer } from '@/components/Contacts';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
