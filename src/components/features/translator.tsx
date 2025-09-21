"use client";

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { translatePhraseAndShowExamples } from '@/ai/flows/translate-phrase-and-show-examples';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Languages, Clipboard, ClipboardCheck, Loader2, Sparkles, BookText, Languages as LanguageIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const translationSchema = z.object({
  phrase: z.string().min(1, { message: 'Please enter a phrase to translate.' }),
});

type TranslationFormInputs = z.infer<typeof translationSchema>;

type TranslationResult = {
  translation: string;
  exampleSentencesSource: string[];
  exampleSentencesTarget: string[];
};

const ResultCard = ({ title, text, onCopy }: { title: string; text: string; onCopy: (text: string) => void }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = () => {
        onCopy(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    return (
        <Card className="bg-background/50">
            <CardHeader className="flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline">{title}</CardTitle>
                <Button variant="ghost" size="icon" onClick={handleCopy} className="text-muted-foreground w-8 h-8">
                    {copied ? <ClipboardCheck className="w-5 h-5 text-green-500" /> : <Clipboard className="w-5 h-5" />}
                </Button>
            </CardHeader>
            <CardContent>
                <p className="text-xl leading-relaxed">{text}</p>
            </CardContent>
        </Card>
    );
}

const ExampleSentences = ({ title, sentences }: { title: string; sentences: string[] }) => (
    <div>
        <h4 className="font-headline text-lg mb-2 flex items-center gap-2 text-muted-foreground">
            <BookText className="w-5 h-5"/>
            {title}
        </h4>
        <ul className="space-y-3 pl-5 list-disc text-foreground/80">
            {sentences.map((sentence, index) => (
                <li key={index} className="leading-relaxed">{sentence}</li>
            ))}
        </ul>
    </div>
);

export default function Translator() {
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [originalPhrase, setOriginalPhrase] = useState('');
  const { toast } = useToast();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<TranslationFormInputs>({
    resolver: zodResolver(translationSchema),
  });

  const onSubmit: SubmitHandler<TranslationFormInputs> = async (data) => {
    setOriginalPhrase(data.phrase);
    setResult(null); // Clear previous results
    try {
      const response = await translatePhraseAndShowExamples({ phrase: data.phrase });
      setResult(response);
    } catch (error) {
      console.error('Translation failed:', error);
      toast({
        title: 'Error',
        description: 'Failed to get translation. Please try again.',
        variant: 'destructive',
      });
    }
  };
  
  const handleCopyToClipboard = (text: string) => {
      navigator.clipboard.writeText(text);
      toast({
          title: "Copied to clipboard!",
      });
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      <Card className="w-full shadow-lg border-primary/20 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-center flex items-center justify-center gap-2">
            <LanguageIcon className="w-8 h-8 text-primary"/>
            Sokhanvar Translator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Textarea
              {...register('phrase')}
              placeholder="Enter a phrase in English or Persian..."
              className="min-h-[120px] text-lg p-4 focus:ring-accent"
              disabled={isSubmitting}
            />
            {errors.phrase && <p className="text-sm text-destructive">{errors.phrase.message}</p>}
            <Button
              type="submit"
              className="w-full h-12 text-lg font-headline bg-primary hover:bg-primary/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-5 w-5" />
              )}
              Translate
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {isSubmitting && (
        <div className="space-y-6">
            <Skeleton className="h-28 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
            </div>
             <div className="space-y-4">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
            </div>
        </div>
      )}

      {result && (
        <div className="space-y-6 animate-in fade-in-50 duration-500">
            <ResultCard title="Translation" text={result.translation} onCopy={handleCopyToClipboard}/>
            
            <Card className="bg-background/30">
                <CardContent className="pt-6 grid md:grid-cols-2 gap-8">
                    <ExampleSentences title="Original Examples" sentences={result.exampleSentencesSource} />
                    <ExampleSentences title="Translated Examples" sentences={result.exampleSentencesTarget} />
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
