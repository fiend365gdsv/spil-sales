using System.Collections.Generic;


namespace Application.DTOs
{
public class SalesOrderDto
{
public int SalesOrderId { get; set; }
public string OrderNumber { get; set; }
public int ClientId { get; set; }
public ClientDto Client { get; set; }
public DateTime OrderDate { get; set; }
public string CreatedBy { get; set; }
public List<SalesOrderLineDto> Lines { get; set; }
}
}