using Application.Interfaces;
using Domain.Entities;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories
{
public class ClientRepository : IClientRepository
{
private readonly AppDbContext _db;
public ClientRepository(AppDbContext db) { _db = db; }


public async Task<Client> AddAsync(Client client)
{
_db.Clients.Add(client);
await _db.SaveChangesAsync();
return client;
}


public async Task<List<Client>> GetAllAsync()
{
return await _db.Clients.AsNoTracking().ToListAsync();
}


public async Task<Client> GetByIdAsync(int id)
{
return await _db.Clients.FindAsync(id);
}
}
}