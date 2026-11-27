namespace DEEMPPORTAL.WebUI.Models
{
    public class ApprovalAccessToken
    {
        public int Id { get; set; }
        public string TokenHash { get; set; } = string.Empty; // Store a SHA256 hash, never plain text
        public string ManagerUserId { get; set; } = string.Empty;
        public int RequestId { get; set; }
        public DateTime ExpiresAt { get; set; }
        public bool IsUsed { get; set; }
    }

}
