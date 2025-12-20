using GeminiServiceAPI.Models;
using GeminiServiceAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace GeminiServiceAPI.Controllers
{
    [ApiController]
    [Route("api")]
    public class GeminiController(IGeminiService geminiService) : ControllerBase
    {
        [HttpPost]
        public async Task<IActionResult> GetAnswer([FromBody] PromptParams promptParams)
        {
            var prompt = promptParams.Prompt;

            if (prompt == string.Empty)
                return BadRequest("Prompt cannot be empty.");

            var response = await geminiService.GetGeminiResponse(prompt);

            return Ok(response);
        }

    }
}
