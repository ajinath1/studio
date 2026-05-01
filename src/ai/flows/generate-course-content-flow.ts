'use server';
/**
 * @fileOverview A Genkit flow for generating various types of course content (description, learning points, marketing blurbs) based on administrative input.
 *
 * - generateCourseContent - A function that handles the AI-powered content generation process.
 * - GenerateCourseContentInput - The input type for the generateCourseContent function.
 * - GenerateCourseContentOutput - The return type for the generateCourseContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCourseContentInputSchema = z.object({
  courseName: z.string().describe('The name of the course.'),
  keyDetails: z.string().describe('Key details and topics covered in the course.'),
  contentType:
    z.enum(['description', 'learning_points', 'marketing_blurb']).describe(
      'The type of content to generate (description, learning_points, marketing_blurb).'
    ),
});
export type GenerateCourseContentInput = z.infer<
  typeof GenerateCourseContentInputSchema
>;

const GenerateCourseContentOutputSchema = z.object({
  generatedContent: z.string().describe('The AI-generated course content.'),
});
export type GenerateCourseContentOutput = z.infer<
  typeof GenerateCourseContentOutputSchema
>;

const BasePromptInputSchema = z.object({
  courseName: z.string(),
  keyDetails: z.string(),
});

const generateDescriptionPrompt = ai.definePrompt({
  name: 'generateDescriptionPrompt',
  input: {schema: BasePromptInputSchema},
  output: {schema: z.string().describe('A detailed course description.')},
  prompt: `You are an expert course content creator for an IT training institute specializing in DevOps, Cloud, and AI. Your goal is to generate compelling and informative content.

Course Name: {{{courseName}}}
Key Details: {{{keyDetails}}}

Generate a detailed and engaging course description for the '{{{courseName}}}' course. The description should be approximately 3-5 paragraphs, highlighting its benefits, target audience, and key takeaways based on the provided key details.
Ensure the tone is professional, enthusiastic, and targets aspiring IT professionals.`,
});

const generateLearningPointsPrompt = ai.definePrompt({
  name: 'generateLearningPointsPrompt',
  input: {schema: BasePromptInputSchema},
  output: {schema: z.string().describe('A list of what will be learned in the course.')},
  prompt: `You are an expert course content creator for an IT training institute specializing in DevOps, Cloud, and AI. Your goal is to generate compelling and informative content.

Course Name: {{{courseName}}}
Key Details: {{{keyDetails}}}

Generate 5-7 compelling and concise 'What You Will Learn' bullet points for the '{{{courseName}}}' course. Each point should clearly state a skill or knowledge outcome. Format these as a markdown unordered list.
Ensure the tone is professional, enthusiastic, and targets aspiring IT professionals.`,
});

const generateMarketingBlurbPrompt = ai.definePrompt({
  name: 'generateMarketingBlurbPrompt',
  input: {schema: BasePromptInputSchema},
  output: {schema: z.string().describe('A short marketing blurb for the course.')},
  prompt: `You are an expert course marketing specialist for an IT training institute specializing in DevOps, Cloud, and AI. Your goal is to create enticing marketing copy.

Course Name: {{{courseName}}}
Key Details: {{{keyDetails}}}

Create a short, engaging marketing blurb (2-3 sentences) for the '{{{courseName}}}' course. This blurb should quickly grab attention, highlight the course's unique selling points, and encourage enrollment.
Ensure the tone is professional, enthusiastic, and targets aspiring IT professionals.`,
});

export async function generateCourseContent(
  input: GenerateCourseContentInput
): Promise<GenerateCourseContentOutput> {
  return generateCourseContentFlow(input);
}

const generateCourseContentFlow = ai.defineFlow(
  {
    name: 'generateCourseContentFlow',
    inputSchema: GenerateCourseContentInputSchema,
    outputSchema: GenerateCourseContentOutputSchema,
  },
  async (input) => {
    let generatedText: string | undefined;

    switch (input.contentType) {
      case 'description':
        const descriptionResult = await generateDescriptionPrompt({
          courseName: input.courseName,
          keyDetails: input.keyDetails,
        });
        generatedText = descriptionResult.output;
        break;
      case 'learning_points':
        const learningPointsResult = await generateLearningPointsPrompt({
          courseName: input.courseName,
          keyDetails: input.keyDetails,
        });
        generatedText = learningPointsResult.output;
        break;
      case 'marketing_blurb':
        const marketingBlurbResult = await generateMarketingBlurbPrompt({
          courseName: input.courseName,
          keyDetails: input.keyDetails,
        });
        generatedText = marketingBlurbResult.output;
        break;
      default:
        throw new Error(`Unsupported content type: ${input.contentType}`);
    }

    if (!generatedText) {
      throw new Error('Failed to generate content.');
    }

    return {generatedContent: generatedText};
  }
);
