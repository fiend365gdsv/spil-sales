using Application.Interfaces;
using Application.DTOs;
using AutoMapper;
using Microsoft.AspNetCore.Mvc;


[ApiController]
[Route("api/[controller]")]
public class ItemsController : ControllerBase
{
private readonly IItemRepository _repo;
private readonly IMapper _mapper;
public ItemsController(IItemRepository repo, IMapper mapper) { _repo = repo; _mapper = mapper; }


[HttpGet]
public async Task<IActionResult> GetAll()
{
var data = await _repo.GetAllAsync();
return Ok(_mapper.Map<List<ItemDto>>(data));
}
[HttpGet("{id}")]
public async Task<IActionResult> Get(int id)
{
var data = await _repo.GetByIdAsync(id);
if (data == null) return NotFound();
return Ok(_mapper.Map<ItemDto>(data));
}
}