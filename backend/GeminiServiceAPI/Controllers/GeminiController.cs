using GeminiServiceAPI.Models;
using GeminiServiceAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace GeminiServiceAPI.Controllers
{
    [ApiController]
    [Route("api")]
    public class GeminiController : ControllerBase
    {
        private readonly IGeminiService _geminiService;
        public GeminiController(IGeminiService geminiService) 
        {
        _geminiService = geminiService;
        }

        [HttpPost]
        public async Task<ActionResult<GeminiResponse>> GetAnswer([FromBody] PromptParams promptParams)
        {
            GeminiResponse response = await _geminiService.GetGeminiResponse(promptParams.prompt);

            return Ok(response);
        }

    }
}
