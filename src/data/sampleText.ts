export const sampleText = `
Artificial Intelligence and the Future of Technology

Artificial intelligence (AI) is rapidly transforming the world we live in. From self-driving cars to virtual assistants, AI is becoming an integral part of our daily lives. The technology behind artificial intelligence has evolved significantly over the past decade, enabling machines to learn from data, recognize patterns, and make decisions with minimal human intervention.

Machine learning, a subset of artificial intelligence, focuses on developing algorithms that allow computers to learn from and make predictions based on data. Deep learning, a further subset of machine learning, uses neural networks with many layers to analyze various factors of data. These technologies power everything from recommendation systems on streaming platforms to advanced medical diagnostics.

Natural language processing (NLP) is another exciting branch of artificial intelligence. NLP enables computers to understand, interpret, and generate human language. This technology is behind chatbots, translation services, and voice-activated assistants that millions of people use daily. The advancements in natural language processing have made it possible for machines to engage in increasingly sophisticated conversations.

The impact of artificial intelligence extends beyond convenience. In healthcare, AI algorithms can detect diseases earlier and more accurately than traditional methods. In finance, artificial intelligence systems can analyze market trends and execute trades in milliseconds. In education, AI-powered tools can personalize learning experiences for each student, adapting to their pace and learning style.

However, the rise of artificial intelligence also raises important ethical questions. Concerns about privacy, job displacement, and algorithmic bias are at the forefront of discussions about the future of AI. As artificial intelligence becomes more powerful, it is crucial that we develop frameworks and regulations that ensure these technologies are used responsibly and ethically.

The future of artificial intelligence holds immense promise. Researchers are working on quantum computing integration with AI, which could exponentially increase processing power. Autonomous systems powered by artificial intelligence are expected to revolutionize transportation, logistics, and manufacturing. The convergence of artificial intelligence with other emerging technologies like blockchain and the Internet of Things (IoT) will create new possibilities we can only begin to imagine.

Climate change and sustainability are areas where artificial intelligence can make a significant impact. AI models can optimize energy consumption, predict weather patterns more accurately, and help in the development of sustainable materials. Machine learning algorithms are already being used to monitor deforestation and track wildlife populations.

In conclusion, artificial intelligence is not just a technological advancement; it is a paradigm shift that will redefine how we interact with the world. The journey of artificial intelligence has just begun, and the possibilities are limitless. Embracing this technology while addressing its challenges will be key to shaping a future that benefits all of humanity.
`;

/** Build autocomplete suggestions from text words */
export function buildSuggestions(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-zA-Z\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 1);

  const unique = [...new Set(words)];
  return unique.sort();
}
