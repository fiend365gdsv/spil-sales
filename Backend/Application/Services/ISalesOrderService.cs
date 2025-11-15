using Application.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;


namespace Application.Services
{
public interface ISalesOrderService
{
Task<List<SalesOrderDto>> GetAllAsync();
Task<SalesOrderDto> GetByIdAsync(int id);
Task<int> CreateAsync(SalesOrderDto dto);
Task UpdateAsync(int id, SalesOrderDto dto);
}
}