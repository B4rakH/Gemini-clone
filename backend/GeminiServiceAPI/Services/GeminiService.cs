using GeminiServiceAPI.Models;

namespace GeminiServiceAPI.Services
{
    public class GeminiService : IGeminiService
    {
        public GeminiService() 
        {
        }

        public async Task<GeminiResponse> GetGeminiResponse(string prompt)
        {
            await Task.Delay(3000);

            // FOR TEST:
            GeminiResponse response = new GeminiResponse()
            {
                response = $"API called succesfully! The question: {prompt}"
            };

            return response;
        }
    }
}
