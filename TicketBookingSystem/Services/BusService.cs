using MongoDB.Driver;
using TicketBookingSystem.Models;
namespace TicketBookingSystem.Services
{
    public class BusService 
    {
    
        private readonly IMongoCollection<Bus> _busCollection;

        public BusService(IMongoDatabase database)
        {
            _busCollection = database.GetCollection<Bus>("Buses");
        }
         
        public async Task<IEnumerable<Bus>> GetAll()
        {
            return await _busCollection.Find(_ => true).ToListAsync();
        }

        public async Task<IEnumerable<Bus>> GetAvailableBuses(string from, string to, DateTime travelDate)
        {
            return await _busCollection.Find(bus =>
                bus.Source == from &&
                bus.Destination == to &&
                bus.DepartureTime.Day == travelDate.Day &&
    bus.DepartureTime.Month == travelDate.Month &&
    bus.DepartureTime.Year == travelDate.Year &&
                bus.AvailableSeats > 0
            ).ToListAsync();
        }

        public async Task<Bus?> GetById(string id)
        {
            return await _busCollection.Find(bus => bus.Id == id).FirstOrDefaultAsync();
        }

        public async Task Create(Bus newBus)
        {
            await _busCollection.InsertOneAsync(newBus);
        }

        public async Task Update(string id, Bus updatedBus)
        {
            await _busCollection.ReplaceOneAsync(bus => bus.Id == id, updatedBus);
        }

        public async Task Delete(string id)
        {
            await _busCollection.DeleteOneAsync(bus => bus.Id == id);
        }
public async Task<bool> UpdateBookedSeats(string id, List<int> newlyBookedSeats)
{
    var filter = Builders<Bus>.Filter.And(
    Builders<Bus>.Filter.Eq(b => b.Id, id),
    Builders<Bus>.Filter.Not(
        Builders<Bus>.Filter.ElemMatch(b => b.BookedSeats, seat => newlyBookedSeats.Contains(seat))
    ),
    Builders<Bus>.Filter.Gte(b => b.AvailableSeats, newlyBookedSeats.Count)
);

    var update = Builders<Bus>.Update
        .AddToSetEach(b => b.BookedSeats, newlyBookedSeats)
        .Inc(b => b.AvailableSeats, -newlyBookedSeats.Count);

    var result = await _busCollection.UpdateOneAsync(filter, update);

    return result.ModifiedCount > 0;
}


    }
}
