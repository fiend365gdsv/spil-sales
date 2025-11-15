using Application.Interfaces;
using Domain.Entities;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories
{
public class SalesOrderRepository : ISalesOrderRepository
{
private readonly AppDbContext _db;
public SalesOrderRepository(AppDbContext db) { _db = db; }


public async Task<SalesOrder> AddAsync(SalesOrder order)
{
_db.SalesOrders.Add(order);
await _db.SaveChangesAsync();
return order;
}
public async Task<List<SalesOrder>> GetAllAsync()
{
return await _db.SalesOrders
.Include(s => s.Client)
.Include(s => s.Lines).ThenInclude(l => l.Item)
.AsNoTracking()
.ToListAsync();
}
public async Task<SalesOrder> GetByIdAsync(int id)
{
return await _db.SalesOrders
.Include(s => s.Client)
.Include(s => s.Lines).ThenInclude(l => l.Item)
.FirstOrDefaultAsync(s => s.SalesOrderId == id);
}


public async Task UpdateAsync(SalesOrder order)
{
_db.SalesOrders.Update(order);
await _db.SaveChangesAsync();
}
}
}