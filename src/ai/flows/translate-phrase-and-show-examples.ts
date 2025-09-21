'use server';
/**
 * @fileOverview A flow to translate a phrase and provide example sentences in both languages.
 *
 * - translatePhraseAndShowExamples - A function that translates a phrase and provides example sentences.
 * - TranslatePhraseAndShowExamplesInput - The input type for the translatePhraseAndShowExamples function.
 * - TranslatePhraseAndShowExamplesOutput - The return type for the translatePhraseAndShowExamples function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const TranslatePhraseAndShowExamplesInputSchema = z.object({
  phrase: z
    .string()
    .describe('The phrase to be translated. Can be in English or Persian.'),
});
export type TranslatePhraseAndShowExamplesInput = z.infer<
  typeof TranslatePhraseAndShowExamplesInputSchema
>;

const TranslatePhraseAndShowExamplesOutputSchema = z.object({
  translation: z.string().describe('The translated phrase.'),
  exampleSentencesSource: z
    .array(z.string())
    .describe('Example sentences in the source language.'),
  exampleSentencesTarget: z
    .array(z.string())
    .describe('Example sentences in the target language.'),
});
export type TranslatePhraseAndShowExamplesOutput = z.infer<
  typeof TranslatePhraseAndShowExamplesOutputSchema
>;

export async function translatePhraseAndShowExamples(
  input: TranslatePhraseAndShowExamplesInput
): Promise<TranslatePhraseAndShowExamplesOutput> {
  return translatePhraseAndShowExamplesFlow(input);
}

const translatePhraseAndShowExamplesPrompt = ai.definePrompt({
  name: 'translatePhraseAndShowExamplesPrompt',
  input: {schema: TranslatePhraseAndShowExamplesInputSchema},
  output: {schema: TranslatePhraseAndShowExamplesOutputSchema},
  prompt: `You are a bilingual translator fluent in both English and Persian (Farsi).

  Your task is to translate the given phrase and provide example sentences in both languages.

  Phrase: {{{phrase}}}

  Translation:
  * The translation of the phrase into the other language.

  Example Sentences in Source Language:
  * A list of 3 example sentences using the phrase in its original language.

  Example Sentences in Target Language:
  * A list of 3 example sentences using the translated phrase in the target language.

  Make sure that the translated phrase and the example sentences are contextually accurate.
  Follow the exact structure mentioned above.
  Do not include any additional information other than the translated phrase and example sentences.
  Do not specify the language in the response, only provide the content.
  Avoid repetition in example sentences.
  Sentences must make sense.
  Make sure sentences are in language of origin.
  `,
});

const translatePhraseAndShowExamplesFlow = ai.defineFlow(
  {
    name: 'translatePhraseAndShowExamplesFlow',
    inputSchema: TranslatePhraseAndShowExamplesInputSchema,
    outputSchema: TranslatePhraseAndShowExamplesOutputSchema,
  },
  async input => {
    const {output} = await translatePhraseAndShowExamplesPrompt(input);
    return output!;
  }
);
