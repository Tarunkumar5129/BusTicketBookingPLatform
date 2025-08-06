using Microsoft.AspNetCore.Mvc;
using TicketBookingSystem.Models;
using TicketBookingSystem.Services;

namespace TicketBookingSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookingController : ControllerBase
    {
        private readonly BookingService _bookingService;

        public BookingController(BookingService bookingService)
        {
            _bookingService = bookingService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateBooking([FromBody] Booking booking)
        {
            if (booking == null) return BadRequest("Invalid booking data.");

            await _bookingService.CreateBooking(booking);
            return Ok(new { success = true });
        }

        [HttpGet("{userId}")]
        public async Task<ActionResult<List<Booking>>> GetUserBookings(string userId)
        {
            var bookings = await _bookingService.GetBookingsByUser(userId);
            return Ok(bookings);
        }
       [HttpDelete("delete/{id}")]
public async Task<IActionResult> Delete(string id)
{
    await _bookingService.Delete(id);
    return NoContent();
}

    }
}
