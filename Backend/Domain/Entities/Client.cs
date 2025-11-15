namespace Domain.Entities
{
public class Client
{
public int ClientId { get; set; }
public string Name { get; set; }
public string AddressLine1 { get; set; }
public string AddressLine2 { get; set; }
public string City { get; set; }
public string PostalCode { get; set; }
public string Phone { get; set; }


public ICollection<SalesOrder> SalesOrders { get; set; }
}
}