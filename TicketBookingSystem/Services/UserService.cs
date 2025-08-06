using MongoDB.Driver;
using TicketBookingSystem.Models;
using Microsoft.Extensions.Options;


namespace TicketBookingSystem.Services
{
    public class UserService
    {
        private readonly IUserRepository _userRepo;

        public UserService(IUserRepository userRepo)
        {
            _userRepo = userRepo;
        }

        public Task<List<User>> GetAll() => _userRepo.GetAll();
        public Task<User?> GetById(string id) => _userRepo.GetById(id);
        public Task Create(User user) => _userRepo.Add(user);
        public Task Update(string id, User user) => _userRepo.Update(id, user);
        public Task Delete(string id) => _userRepo.Delete(id);
      public Task<User?> GetByUsernameAndPassword(string username, string password) => _userRepo.GetByUsernameAndPassword(username, password);



    }
}
