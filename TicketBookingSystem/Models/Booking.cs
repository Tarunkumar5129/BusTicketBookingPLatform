using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System;
using System.Collections.Generic;

namespace TicketBookingSystem.Models
{
    public class Booking
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public required string Id { get; set; }
        public required string busId { get; set; }
        public required string UserId { get; set; }
        public required string BusNumber { get; set; }
        public required List<int> SeatsBooked { get; set; }
        public required string From { get; set; }
        public required string To { get; set; }
        public DateTime JourneyDate { get; set; }
        public double TotalFarePaid { get; set; }
    }
}
