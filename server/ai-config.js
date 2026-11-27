function getAIConfig() {
  return {
    apiKey: process.env.AI_API_KEY?.trim() || '',
    baseUrl: (
      process.env.AI_BASE_URL ||
      'https://generativelanguage.googleapis.com/v1beta/openai'
    ).trim().replace(/\/+$/, ''),
    model: (
      process.env.AI_MODEL || 'gemini-3.8-flash'
    ).trim(),
  };
}

module.exports = { getAIConfig };