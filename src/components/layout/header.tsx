'use client';
import { ThemeToggle } from './theme-toggle';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Header() {
  const logo = PlaceHolderImages.find(p => p.id === 'logo');
  
  return (
    <header className="bg-card/50 backdrop-blur-lg sticky top-0 z-50 border-b">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link href="/" className="flex items-center gap-3">
          {logo && (
            <Image 
              src={logo.imageUrl}
              width={40}
              height={40}
              alt={logo.description}
              data-ai-hint={logo.imageHint}
            />
          )}
          <h1 className="text-2xl font-headline font-bold gradient-text">Sokhanvar</h1>
        </Link>
        <div className="flex items-center gap-2">
            <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
