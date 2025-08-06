using MongoDB.Driver;
using TicketBookingSystem.Models;
using Microsoft.Extensions.Options;
using MongoDB.Bson;

namespace TicketBookingSystem.Services
{
    public class BookingService
    {
        private readonly IMongoCollection<Booking> _bookingsCollection;
        private readonly IMongoCollection<Bus> _busCollection;
        public BookingService(IOptions<MongoDBSettings> mongoSettings)
        {
            var mongoClient = new MongoClient(mongoSettings.Value.ConnectionString);
            var mongoDatabase = mongoClient.GetDatabase(mongoSettings.Value.DatabaseName);

            _bookingsCollection = mongoDatabase.GetCollection<Booking>(mongoSettings.Value.BookingsCollectionName);
             _busCollection = mongoDatabase.GetCollection<Bus>("Buses");
              
        }

        public async Task CreateBooking(Booking booking)
        {

            await _bookingsCollection.InsertOneAsync(booking);
        }
        public async Task<List<Booking>> GetBookingsByUser(string userId)
        {
            return await _bookingsCollection.Find(b => b.UserId == userId).ToListAsync();
        }
        public async Task Delete(string id)
{
    var booking = await _bookingsCollection.Find(b => b.Id == id).FirstOrDefaultAsync();
    if (booking == null) return;

    var bus = await _busCollection.Find(b => b.Id == booking.busId).FirstOrDefaultAsync();
    if (bus != null)
    {
       
        bus.BookedSeats = bus.BookedSeats.Except(booking.SeatsBooked).ToList();
        bus.AvailableSeats += booking.SeatsBooked.Count;

        
        await _busCollection.ReplaceOneAsync(b => b.Id == bus.Id, bus);
    }
    await _bookingsCollection.DeleteOneAsync(b => b.Id == id);
}


    }
}
