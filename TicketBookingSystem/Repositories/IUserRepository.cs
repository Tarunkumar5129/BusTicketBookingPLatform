using TicketBookingSystem.Models;

public interface IUserRepository
{
    Task<List<User>> GetAll();
    Task<User?> GetById(string id);
    Task Add(User user);
    Task Update(string id, User user);
    Task Delete(string id);
    Task<User?> GetByUsernameAndPassword(string username, string password);

}
