using GeminiServiceAPI.Models;

namespace GeminiServiceAPI.Services
{
    public class GeminiService : IGeminiService
    {
        public GeminiService() 
        {
        }

        public GeminiResponse GetGeminiResponse(string prompt)
        {
            // FOR TEST:
            GeminiResponse response = new GeminiResponse()
            {
                response = $"API called succesfully! The question: {prompt}"
            };

            return response;
        }
    }
}
