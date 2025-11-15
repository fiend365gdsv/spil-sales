using Domain.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;


namespace Application.Interfaces
{
public interface IClientRepository
{
Task<List<Client>> GetAllAsync();
Task<Client> GetByIdAsync(int id);
Task<Client> AddAsync(Client client);
}
}