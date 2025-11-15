using Application.DTOs;
using AutoMapper;
using Domain.Entities;


namespace Infrastructure.Mappings
{
public class AutoMapperProfile : Profile
{
public AutoMapperProfile()
{
CreateMap<Client, ClientDto>().ReverseMap();
CreateMap<Item, ItemDto>().ReverseMap();
CreateMap<SalesOrder, SalesOrderDto>().ReverseMap();
CreateMap<SalesOrderLine, SalesOrderLineDto>()
.ForMember(dest => dest.ItemCode, opt => opt.MapFrom(src => src.Item.ItemCode))
.ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Item.Description))
.ForMember(dest => dest.ExclAmount, opt => opt.MapFrom(src => src.Quantity * src.Price))
.ForMember(dest => dest.TaxAmount, opt => opt.MapFrom(src => (src.Quantity * src.Price) * src.TaxRate / 100))
.ForMember(dest => dest.InclAmount, opt => opt.MapFrom(src => (src.Quantity * src.Price) * (1 + src.TaxRate / 100)));
CreateMap<SalesOrderLineDto, SalesOrderLine>();
}
}
}