using GeminiServiceAPI.Models;
using GeminiServiceAPI.Services;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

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
        public ActionResult<GeminiResponse> GetAnswer([FromBody] QuestionParams questionParams) 
        {
            GeminiResponse response = _geminiService.GetGeminiResponse(questionParams.question);

            return Ok(response);
        }

    }
}
