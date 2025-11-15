using Application.DTOs;
using Application.Interfaces;
using AutoMapper;
using Domain.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Application.Services
{
public class SalesOrderService : ISalesOrderService
{
private readonly ISalesOrderRepository _repo;
private readonly IMapper _mapper;
public SalesOrderService(ISalesOrderRepository repo, IMapper mapper) { _repo = repo; _mapper = mapper; }


public async Task<int> CreateAsync(SalesOrderDto dto)
{
var entity = _mapper.Map<SalesOrder>(dto);
entity.OrderDate = dto.OrderDate == default ? System.DateTime.UtcNow : dto.OrderDate;
var created = await _repo.AddAsync(entity);
return created.SalesOrderId;
}


public async Task<List<SalesOrderDto>> GetAllAsync()
{
var data = await _repo.GetAllAsync();
return _mapper.Map<List<SalesOrderDto>>(data);
}
public async Task<SalesOrderDto> GetByIdAsync(int id)
{
var data = await _repo.GetByIdAsync(id);
return _mapper.Map<SalesOrderDto>(data);
}
public async Task UpdateAsync(int id, SalesOrderDto dto)
{
var existing = await _repo.GetByIdAsync(id);
if (existing == null) throw new System.Exception("Order not found");
// Map values (simple approach)
existing.OrderNumber = dto.OrderNumber;
existing.ClientId = dto.ClientId;
existing.OrderDate = dto.OrderDate;
existing.CreatedBy = dto.CreatedBy;


// Replace lines - for simplicity remove and add
existing.Lines = dto.Lines.Select(l => new SalesOrderLine {
LineId = l.LineId,
ItemId = l.ItemId,
Note = l.Note,
Quantity = l.Quantity,
Price = l.Price,
TaxRate = l.TaxRate
}).ToList();


await _repo.UpdateAsync(existing);
}
}
}