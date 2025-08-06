using Microsoft.AspNetCore.Mvc;
using TicketBookingSystem.Models;
using TicketBookingSystem.Services;

namespace TicketBookingSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly UserService _userService;

        public UserController(UserService userService)
        {
            _userService = userService;
        }

        [HttpGet]
        public async Task<ActionResult<List<User>>> GetAll() =>
            Ok(await _userService.GetAll());

        [HttpGet("{id}")]
        public async Task<ActionResult<User>> Get(string id)
        {
            var user = await _userService.GetById(id);
            if (user == null) return NotFound();
            return user;
        }

        [HttpPost]
        public async Task<IActionResult> Create(User user)
        {
            await _userService.Create(user);
            return CreatedAtAction(nameof(Get), new { id = user.Id }, user);
        }

        

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            var existing = await _userService.GetById(id);
            if (existing == null) return NotFound();

            await _userService.Delete(id);
            return NoContent();
        }

        [HttpPost("login")]
public async Task<IActionResult> Login([FromBody] LoginRequest request)
{
    var user = await _userService.GetByUsernameAndPassword(request.Username, request.Password);
    
    if (user == null)
    {
        return Unauthorized("Invalid username or password.");
    }

    return Ok(user);
}
    }
}
