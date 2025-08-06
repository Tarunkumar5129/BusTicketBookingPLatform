using MongoDB.Driver;
using TicketBookingSystem.Models;

namespace TicketBookingSystem.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly IMongoCollection<User> _users;

        public UserRepository(IMongoClient mongoClient)
        {
            var database = mongoClient.GetDatabase("TicketBookingDB");
            _users = database.GetCollection<User>("Users");
        }

        public async Task<List<User>> GetAll()
        {
            return await _users.Find(_ => true).ToListAsync();
        }

        public async Task<User?> GetById(string id)
        {
            return await _users.Find(u => u.Id == id).FirstOrDefaultAsync();
        }

        public async Task Add(User user)
        {
            await _users.InsertOneAsync(user);
        }

        public async Task Update(string id, User user)
        {
            await _users.ReplaceOneAsync(u => u.Id == id, user);
        }

        public async Task Delete(string id)
        {
            await _users.DeleteOneAsync(u => u.Id == id);
        }
           public async Task<User?> GetByUsernameAndPassword(string username, string password)
        {
            return await _users
                .Find(u => u.Username == username && u.Password == password)
                .FirstOrDefaultAsync();
        }


    }
}
