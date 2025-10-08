using GeminiServiceAPI.Models;

namespace GeminiServiceAPI.Services
{
    public interface IGeminiService
    {
        GeminiResponse GetGeminiResponse(string question);
    }
}
