namespace DEEMPPORTAL.Domain.Ticket
{
    public class EmailNotificationParams
    {

        public int? TicketId { get; set; } 
        public string? StringTicketId { get; set; }
        public string? ManagerEmailId { get; set; }
        public string? Sender { get; set; } 
        public string? RecipientEmailId { get; set; }
        public string? RecipientName { get; set; }
        public int? RecipientUserCode { get; set; }
        public string? Subject { get; set; }
        public string? Body { get; set; }
        public string? CarbonCopy { get; set; }

        public string? BlindCarbonCopy { get; set; }
    }
}
