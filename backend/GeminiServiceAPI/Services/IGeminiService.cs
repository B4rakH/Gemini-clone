using GeminiServiceAPI.Models;

namespace GeminiServiceAPI.Services
{
    public interface IGeminiService
    {
        Task<GeminiResponse> GetGeminiResponse(string question);
    }
}
