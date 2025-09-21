import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Loader2, Sparkles, Languages, MessageSquareQuote } from 'lucide-react';

export default function Loading() {
  const logo = PlaceHolderImages.find(p => p.id === 'logo');

  return (
    <div className="gradient-bg flex items-center justify-center min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-accent/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="text-center p-8 bg-card/60 backdrop-blur-lg rounded-3xl shadow-2xl flex flex-col items-center gap-6 relative z-10 border border-border/50">
        {logo && (
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-accent/50 rounded-full blur-lg animate-pulse"></div>
            <Image
              src={logo.imageUrl}
              width={80}
              height={80}
              alt="Sokhanvar Logo"
              className="animate-float relative z-10 drop-shadow-2xl"
              data-ai-hint={logo.imageHint}
            />
          </div>
        )}

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 text-3xl font-headline font-bold text-primary">
            <Loader2 className="animate-spin w-8 h-8" />
            <span className="gradient-text">
              Sokhanvar
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-lg text-muted-foreground">
            <span>Loading Translator...</span>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Languages className="w-4 h-4 text-accent" />
            <span>Accurate</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageSquareQuote className="w-4 h-4 text-primary" />
            <span>Contextual</span>
          </div>
          <div className="flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span>AI-Powered</span>
          </div>
        </div>
      </div>
    </div>
  );
}
