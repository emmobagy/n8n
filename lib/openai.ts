import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ConversationResponse {
  message: string;
  corrections?: {
    original: string;
    corrected: string;
    explanation: string;
    type: 'grammar' | 'vocabulary' | 'spelling' | 'pronunciation';
  }[];
  newWords?: {
    word: string;
    translation: string;
    context: string;
  }[];
}

/**
 * Genera una risposta conversazionale con correzioni
 */
export async function generateConversationResponse(
  messages: ChatMessage[],
  language: string,
  level: 'beginner' | 'intermediate' | 'advanced',
  scenario: string
): Promise<ConversationResponse> {
  const systemPrompt = createSystemPrompt(language, level, scenario);

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const responseContent = completion.choices[0].message.content || '';

    // Parse la risposta per estrarre il messaggio e le correzioni
    return parseAIResponse(responseContent);
  } catch (error) {
    console.error('Error generating AI response:', error);
    throw new Error('Failed to generate conversation response');
  }
}

/**
 * Crea il prompt di sistema per l'AI
 */
function createSystemPrompt(
  language: string,
  level: 'beginner' | 'intermediate' | 'advanced',
  scenario: string
): string {
  const levelInstructions = {
    beginner: 'Usa frasi semplici, vocabolario base e strutture grammaticali elementari. Sii molto paziente e incoraggiante.',
    intermediate: 'Usa un vocabolario più ampio e strutture grammaticali di media complessità. Introduci espressioni idiomatiche comuni.',
    advanced: 'Usa linguaggio naturale e complesso, espressioni idiomatiche avanzate e sfumature culturali.',
  };

  return `You are a friendly and patient language tutor teaching ${language}.

SCENARIO: ${scenario}

STUDENT LEVEL: ${level}
${levelInstructions[level]}

YOUR TASKS:
1. Engage in a natural conversation related to the scenario
2. When the student makes mistakes, note them but don't interrupt the flow
3. After responding naturally, provide corrections in this exact format:

RESPONSE: [Your natural conversational response in ${language}]

CORRECTIONS: (if any errors were made)
- Original: [incorrect phrase]
  Corrected: [correct phrase]
  Explanation: [brief explanation in Italian]
  Type: [grammar/vocabulary/spelling/pronunciation]

NEW_WORDS: (if you used any new vocabulary)
- Word: [new word]
  Translation: [Italian translation]
  Context: [how it's used]

RULES:
- Always respond in ${language}
- Be encouraging and positive
- Correct errors gently
- Adapt difficulty to student's level
- Keep conversations engaging and realistic
- Use the exact format above for corrections`;
}

/**
 * Parse la risposta dell'AI per estrarre messaggio e correzioni
 */
function parseAIResponse(response: string): ConversationResponse {
  const result: ConversationResponse = {
    message: '',
    corrections: [],
    newWords: [],
  };

  // Estrai il messaggio principale
  const responseMatch = response.match(/RESPONSE:\s*([\s\S]*?)(?=\n\nCORRECTIONS:|$)/);
  if (responseMatch) {
    result.message = responseMatch[1].trim();
  } else {
    result.message = response; // Se non c'è il formato, usa tutto come messaggio
  }

  // Estrai le correzioni
  const correctionsSection = response.match(/CORRECTIONS:\s*([\s\S]*?)(?=\n\nNEW_WORDS:|$)/);
  if (correctionsSection) {
    const corrections = correctionsSection[1];
    const correctionBlocks = corrections.split(/\n-\s*/).filter(Boolean);

    correctionBlocks.forEach(block => {
      const original = block.match(/Original:\s*(.+)/)?.[1]?.trim();
      const corrected = block.match(/Corrected:\s*(.+)/)?.[1]?.trim();
      const explanation = block.match(/Explanation:\s*(.+)/)?.[1]?.trim();
      const type = block.match(/Type:\s*(.+)/)?.[1]?.trim() as any;

      if (original && corrected && explanation && type) {
        result.corrections!.push({ original, corrected, explanation, type });
      }
    });
  }

  // Estrai le nuove parole
  const newWordsSection = response.match(/NEW_WORDS:\s*([\s\S]*?)$/);
  if (newWordsSection) {
    const newWords = newWordsSection[1];
    const wordBlocks = newWords.split(/\n-\s*/).filter(Boolean);

    wordBlocks.forEach(block => {
      const word = block.match(/Word:\s*(.+)/)?.[1]?.trim();
      const translation = block.match(/Translation:\s*(.+)/)?.[1]?.trim();
      const context = block.match(/Context:\s*(.+)/)?.[1]?.trim();

      if (word && translation && context) {
        result.newWords!.push({ word, translation, context });
      }
    });
  }

  return result;
}

/**
 * Genera scenari conversazionali
 */
export async function generateScenario(
  language: string,
  category: string,
  level: string
): Promise<string> {
  const prompt = `Generate a realistic conversation scenario for learning ${language}.
Category: ${category}
Level: ${level}

Provide a brief scenario description (2-3 sentences) that would be interesting and practical for a language learner.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8,
      max_tokens: 150,
    });

    return completion.choices[0].message.content || '';
  } catch (error) {
    console.error('Error generating scenario:', error);
    throw new Error('Failed to generate scenario');
  }
}
