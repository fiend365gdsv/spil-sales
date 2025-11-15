using Domain.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;


namespace Application.Interfaces
{
public interface IItemRepository
{
Task<List<Item>> GetAllAsync();
Task<Item> GetByIdAsync(int id);
}
}