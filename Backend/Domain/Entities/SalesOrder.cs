namespace Domain.Entities
{
public class SalesOrder
{
public int SalesOrderId { get; set; }
public string OrderNumber { get; set; }
public int ClientId { get; set; }
public Client Client { get; set; }
public DateTime OrderDate { get; set; }
public string CreatedBy { get; set; }
public ICollection<SalesOrderLine> Lines { get; set; }
}
}