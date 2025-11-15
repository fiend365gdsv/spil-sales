using Application.Services;
using Application.DTOs;
using Microsoft.AspNetCore.Mvc;


[ApiController]
[Route("api/[controller]")]
public class SalesOrdersController : ControllerBase
{
private readonly ISalesOrderService _service;
public SalesOrdersController(ISalesOrderService service) { _service = service; }


[HttpGet]
public async Task<IActionResult> GetAll() => Ok(await _service.GetAllAsync());


[HttpGet("{id}")]
public async Task<IActionResult> Get(int id) => Ok(await _service.GetByIdAsync(id));


[HttpPost]
public async Task<IActionResult> Create([FromBody] SalesOrderDto dto)
{
var id = await _service.CreateAsync(dto);
return CreatedAtAction(nameof(Get), new { id }, id);
}
[HttpPut("{id}")]
public async Task<IActionResult> Update(int id, [FromBody] SalesOrderDto dto)
{
await _service.UpdateAsync(id, dto);
return NoContent();
}
}