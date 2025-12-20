using GeminiServiceAPI.Models;
using Google.GenAI;

namespace GeminiServiceAPI.Services
{
    public class GeminiService(Client client) : IGeminiService
    {
        public async Task<GeminiResponse> GetGeminiResponse(string prompt)
        {
            var response = await client.Models.GenerateContentAsync(
              model: "gemini-2.5-flash", contents: prompt
            );

            return new GeminiResponse{
                Response = response.Candidates[0].Content.Parts[0].Text ?? "No response received"
            };
        }
    }
}
