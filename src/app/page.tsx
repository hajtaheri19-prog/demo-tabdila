import Header from '@/components/layout/header';
import Translator from '@/components/features/translator';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        <Translator />
      </main>
      <Footer />
    </div>
  );
}
