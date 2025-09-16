import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

// Mock stories for demo purposes when API key is not available
const mockStories = {
  character: {
    adventurous: "Elena Stormbringer adjusted her leather gloves as she stood at the edge of the ancient forest. The trees whispered secrets that only she could understand, their gnarled branches reaching toward her like old friends welcoming her home. Born to a family of traveling merchants, Elena had always felt the call of adventure in her blood. Her motivation was simple yet profound: to discover the lost temple of Aethermoor and prove that the old legends were more than mere fairy tales.\n\nAs she stepped into the shadows between the towering oaks, her emerald eyes gleamed with determination. The compass her grandmother had given her spun wildly, confirming what she had suspected - magic still flowed through these woods like an underground river. Elena's quick wit and fearless nature had gotten her out of countless scrapes before, but something told her this journey would test every skill she had learned in her twenty-five years of exploration.\n\nThe first challenge came sooner than expected. A massive stone guardian, covered in luminescent moss, blocked the path ahead. Its eyes glowed amber in the dappled sunlight, and Elena realized that her grandmother's stories about the forest's protectors weren't just bedtime tales after all.",
    
    mysterious: "The candlelight flickered across Marcus Blackthorne's weathered face as he studied the peculiar letter that had arrived with no postmark. His detective instincts, honed by thirty years on the force, told him this was no ordinary correspondence. The handwriting seemed familiar, yet he couldn't place it - like a half-remembered dream that dances just beyond conscious recall.\n\nMarcus had seen enough mysteries in his time to know when something was genuinely supernatural rather than merely unexplained. This letter, with its cryptic references to 'the debt of shadows' and 'the price of forgotten sins,' felt different. Personal. His motivation for pursuing this case went beyond professional duty; it touched something deep and uncomfortable in his past.\n\nThe grandfather clock in the corner chimed midnight as Marcus made his decision. He would follow the letter's instructions and meet the anonymous sender at the old cemetery on Raven's Hill. As he reached for his coat, a photograph fell from between the letter's pages - a picture of his long-dead partner, taken just days before the incident that had ended his career and nearly his life. On the back, in the same mysterious handwriting, were the words: 'Some secrets refuse to stay buried, Marcus. It's time to remember what you chose to forget.'"
  },
  
  mood: {
    whimsical: "In the peculiar town of Buttonbridge, where the streetlamps wore tiny top hats and the mailboxes hummed lullabies, Professor Nimblefinger's Extraordinary Emporium was having its annual 'Backwards Day' sale. Everything in the shop was delightfully upside down: books read themselves aloud while customers listened with their eyes closed, teacups filled themselves with liquid moonbeams, and the cash register paid customers instead of charging them.\n\nMabel Tinkertoes, age seven and three-quarters, had been saving her allowance for exactly this sort of adventure. She skipped through the shop's rainbow-colored doorway with her pet caterpillar, Sir Wigglebottom, perched on her shoulder like a fuzzy green advisor. The air smelled of cinnamon clouds and forgotten dreams, and everything seemed to sparkle with its own inner light.\n\n'Welcome, welcome!' called Professor Nimblefinger, whose beard changed colors with his moods and was currently a cheerful shade of lavender. 'What impossible thing would you like to make possible today?' Mabel grinned and pointed to a snow globe that contained an entire miniature circus, complete with dancing elephants no bigger than thimbles.",
    
    dark: "The abandoned psychiatric hospital on Blackmoor Ridge had been shuttered for twenty years, but Dr. Sarah Chen could still hear the echoes of screams that had once filled its halls. As the lead investigator for the state's medical licensing board, she had been tasked with reviewing the facility's records before its demolition. What she found in the basement archives would haunt her for the rest of her days.\n\nThe patient files told a story of experimental treatments that crossed every ethical boundary known to medicine. Dr. Harrison Vex, the hospital's former director, had been conducting unauthorized trials on patients deemed 'incurable' by society. The detailed notes described procedures that seemed more like torture than therapy, all conducted under the guise of advancing psychiatric science.\n\nSarah's hands trembled as she photographed page after page of evidence. The deeper she dug, the more she realized that Dr. Vex's work hadn't ended with the hospital's closure. Recent disappearances in the surrounding towns followed the same pattern as his patient selection criteria. As footsteps echoed in the corridor behind her, Sarah realized she might have discovered the truth too late."
  }
};

const generatePrompt = (feature, formData) => {
  const { character, tone, prompt, length } = formData;
  
  let systemPrompt = '';
  let userPrompt = '';
  
  switch (feature) {
    case 'character':
      systemPrompt = `You are a creative writing assistant specializing in character-driven storytelling. Create compelling story openings that introduce characters in engaging situations.`;
      userPrompt = `Create a ${tone} story opening featuring a character with these details:
        Name: ${character.name || 'unnamed protagonist'}
        Age: ${character.age || 'unspecified age'}
        Traits: ${character.traits || 'mysterious background'}
        Backstory: ${character.backstory || 'unknown past'}
        Motivation: ${character.motivation || 'seeking their destiny'}
        
        Length: ${length} (short=150-200 words, medium=250-350 words, long=400-500 words)
        Tone: ${tone}
        
        Focus on introducing the character in an intriguing situation that hooks the reader and showcases their personality.`;
      break;
      
    case 'mood':
      systemPrompt = `You are a creative writing assistant specializing in mood and atmosphere. Create stories that perfectly capture the specified emotional tone.`;
      userPrompt = `Create a ${tone} story based on this prompt: "${prompt || 'A mysterious discovery changes everything'}"
        
        Length: ${length} (short=150-200 words, medium=250-350 words, long=400-500 words)
        Tone: ${tone}
        
        Focus on creating a rich atmosphere that embodies the ${tone} mood throughout the narrative.`;
      break;
      
    case 'plot':
      systemPrompt = `You are a creative writing assistant specializing in plot development. Take existing story elements and expand them with compelling plot twists and developments.`;
      userPrompt = `Expand this story concept with plot developments and twists: "${prompt || 'A character discovers something that changes their understanding of reality'}"
        
        Length: ${length} (short=150-200 words, medium=250-350 words, long=400-500 words)
        Tone: ${tone}
        
        Include unexpected plot developments, character revelations, or surprising twists that add depth to the narrative.`;
      break;
      
    case 'snippet':
      systemPrompt = `You are a creative writing assistant specializing in crafting specific narrative elements like dialogue, descriptions, and character moments.`;
      userPrompt = `Create a focused narrative snippet based on: "${prompt || 'A crucial conversation between two characters'}"
        
        Length: ${length} (short=100-150 words, medium=200-250 words, long=300-400 words)
        Tone: ${tone}
        
        Focus on crafting a specific scene or moment with rich detail, whether it's dialogue, description, or internal monologue.`;
      break;
      
    default:
      systemPrompt = `You are a creative writing assistant. Help create engaging stories.`;
      userPrompt = `Create a ${tone} story. Length: ${length}`;
  }
  
  return { systemPrompt, userPrompt };
};

export const generateStory = async (feature, formData) => {
  // Check if we have a valid API key
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  
  if (!apiKey || apiKey === 'demo-key') {
    // Return mock story for demo
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay
    
    const mockCategory = feature === 'character' ? 'character' : 'mood';
    const stories = mockStories[mockCategory];
    const toneStories = stories[formData.tone] || stories[Object.keys(stories)[0]];
    
    return toneStories;
  }
  
  try {
    const { systemPrompt, userPrompt } = generatePrompt(feature, formData);
    
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      max_tokens: 600,
      temperature: 0.8
    });
    
    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating story:', error);
    
    // Fallback to mock story if API fails
    const mockCategory = feature === 'character' ? 'character' : 'mood';
    const stories = mockStories[mockCategory];
    const toneStories = stories[formData.tone] || stories[Object.keys(stories)[0]];
    
    return toneStories;
  }
};