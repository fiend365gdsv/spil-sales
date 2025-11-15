using Application.Interfaces;
using Domain.Entities;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;


namespace Infrastructure.Repositories
{
public class ItemRepository : IItemRepository
{
private readonly AppDbContext _db;
public ItemRepository(AppDbContext db) { _db = db; }


public async Task<List<Item>> GetAllAsync() => await _db.Items.AsNoTracking().ToListAsync();


public async Task<Item> GetByIdAsync(int id) => await _db.Items.FindAsync(id);
}
}