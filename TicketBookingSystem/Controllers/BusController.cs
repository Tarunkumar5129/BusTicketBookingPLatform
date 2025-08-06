
using Microsoft.AspNetCore.Mvc;
using TicketBookingSystem.Models;
using TicketBookingSystem.Services;

namespace TicketBookingSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BusController : ControllerBase
    {
        private readonly BusService _busService;

        public BusController(BusService busService)
        {
            _busService = busService;
        }

        [HttpGet]
        public async Task<ActionResult<List<Bus>>> GetAllBuses()
        {
            var buses = await _busService.GetAll();
            return Ok(buses);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Bus>> Get(string id)
        {
            var bus = await _busService.GetById(id);
            if (bus == null) return NotFound();
            return bus;
        }

        [HttpPost]
        public async Task<IActionResult> Create(Bus bus)
        {
            await _busService.Create(bus);
            return CreatedAtAction(nameof(Get), new { id = bus.Id }, bus);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(string id, Bus updatedBus)
        {
            var existing = await _busService.GetById(id);
            if (existing == null) return NotFound();

            updatedBus.Id = existing.Id;
            await _busService.Update(id, updatedBus);
            return NoContent();
        }
        [HttpGet("search")]
        public async Task<ActionResult<List<Bus>>> SearchBuses([FromQuery] string from, [FromQuery] string to, [FromQuery] DateTime date)
        {
            // Console.WriteLine($"Source: {from}, Destination: {to}, TravelDate: {date.Day}");

            var buses = await _busService.GetAvailableBuses(from, to, date);
            return Ok(buses);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            var existing = await _busService.GetById(id);
            if (existing == null) return NotFound();

            await _busService.Delete(id);
            return NoContent();
        }
       
[HttpPut("{id}/booked-seats")]
public async Task<IActionResult> UpdateBookedSeats(string id, [FromBody] List<int> bookedSeats)
{
    var bus = await _busService.GetById(id);
    if (bus == null) return NotFound();

        List<int> conflictSeats = new List<int>();

    foreach (var seat in bookedSeats)
    {
        foreach (var booked in bus.BookedSeats)
        {
            if (seat == booked)
            {
                conflictSeats.Add(seat);
                break;
            }
        }
    }

    if (conflictSeats.Count > 0)
    {
                return BadRequest("Someone booked the selected seats");
    }

    bool result = await _busService.UpdateBookedSeats(id, bookedSeats);
    if (!result)
        return BadRequest("Failed to book seats.");

    return NoContent(); 
}
    }
}
