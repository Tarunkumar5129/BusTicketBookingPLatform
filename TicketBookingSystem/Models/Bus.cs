using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace TicketBookingSystem.Models
{
    public class Bus
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; } = null!;

        [BsonElement("BusNumber")]
        public string BusNumber { get; set; } = null!;

        public string Source { get; set; } = null!;
        public string Destination { get; set; } = null!;
        public DateTime DepartureTime { get; set; }
        public int TotalSeats { get; set; }
        public int AvailableSeats { get; set; }
        public decimal Fare { get; set; }
        
        [BsonElement("BookedSeats")]
        public List<int> BookedSeats { get; set; } = new List<int>();

    }
}
