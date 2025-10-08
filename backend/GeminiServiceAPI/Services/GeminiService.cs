using GeminiServiceAPI.Models;

namespace GeminiServiceAPI.Services
{
    public class GeminiService : IGeminiService
    {
        public GeminiService() 
        {
        }

        public GeminiResponse GetGeminiResponse(string question)
        {
            // FOR TEST:
            GeminiResponse response = new GeminiResponse()
            {
                question = question,
                answer = $"API called succesfully! The question: ${question}"
            };

            return response;
        }
    }
}
