using DEEMPPORTAL.Application.Library.Form;
using DEEMPPORTAL.Common;
using DEEMPPORTAL.Domain;
using DEEMPPORTAL.Domain.Library;
using DEEMPPORTAL.Domain.Ticket;
using DocumentFormat.OpenXml.ExtendedProperties;
using DocumentFormat.OpenXml.Spreadsheet;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.Data;
using System.IdentityModel.Tokens.Jwt;
using System.Net.Mail;
using System.Security.Claims;
using System.Text;




namespace DEEMPPORTAL.Application.Ticket;

public class TicketService(ITicketRepository ticketRepository,
    EmailService emailService, 
    IConfiguration configuration,
    CurrentUser cu
    ) : ITicketService
{
    private readonly ITicketRepository _ticketRepository = ticketRepository;
    private readonly EmailService _emailService = emailService;
    private readonly CurrentUser _cu = cu;
    private readonly string _jwtKey = configuration.GetSection("Jwt:Key").Value ?? "";
    private readonly string _jwtIssuer = configuration.GetSection("Jwt:Issuer").Value ?? "";
    private readonly string _jwtAudience = configuration.GetSection("Jwt:Audience").Value ?? "";
    public async Task<TicketResponse> CreateTicketAsync(CreateTicketParams request)
    {

        var result = await _ticketRepository.CreateTicketAsync(request);

        return result;
    }
    public async Task<IEnumerable<TicketResponse>> GetAllTicketAsync(int OrgCode, int LocCode, int DeptCode)
    {
        return await _ticketRepository.GetAllTicketAsync(OrgCode, LocCode, DeptCode);
    }
    public async Task<IEnumerable<TicketResponse>> GetFilteredTicketAsync(int UserCode)
    {
        return await _ticketRepository.GetFilteredTicketAsync(UserCode);
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetUserOptionsAsync()
    {
        return await _ticketRepository.GetUserOptionsAsync();
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetManagmentAuthorizedUserListAsync()
    {
        return await _ticketRepository.GetManagmentAuthorizedUserListAsync();
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetAssigneeOptionsAsync(int OrgCode, int LocCode, int DeptCode)
    {
        return await _ticketRepository.GetAssigneeOptionsAsync(OrgCode, LocCode, DeptCode);
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetPriorityOptionsAsync(int OrgCode, int LocCode, int DeptCode)
    {
        return await _ticketRepository.GetPriorityOptionsAsync(OrgCode, LocCode, DeptCode);
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetTicketDepartmentOptionsAsync(int OrgCode, int LocCode)
    {
        return await _ticketRepository.GetTicketDepartmentOptionsAsync(OrgCode, LocCode);
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetModuleOptionsAsync(int OrgCode, int LocCode, int DeptCode)
    {
        return await _ticketRepository.GetModuleOptionsAsync(OrgCode, LocCode, DeptCode);
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetDurationUnitOptionsAsync()
    {
        return await _ticketRepository.GetDurationUnitOptionsAsync();
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetStatusOptionsAsync(int OrgCode, int LocCode, int DeptCode)
    {
        return await _ticketRepository.GetStatusOptionsAsync(OrgCode, LocCode, DeptCode);
    }
    public async Task<IEnumerable<TicketSelectOptions>> GetTypeOptionsAsync(int OrgCode, int LocCode, int DeptCode, string IsVisible)
    {
        return await _ticketRepository.GetTypeOptionsAsync(OrgCode, LocCode, DeptCode, IsVisible);
    }
    public async Task<bool> SendEmailNotificationAsync(TicketEmailNotification request)
    {
        return await _ticketRepository.SendEmailNotificationAsync(request);
    }
    public async Task<bool> SendManagementEmailNotificationAsync(EmailNotificationParams request)
    {
        return await _ticketRepository.SendManagementEmailNotificationAsync(request);
    }
   
    public async Task<TicketResponse> UpdateTicketAsync(UpdateTicketParams ticket)
    {
        var updatedTicket = await _ticketRepository.UpdateTicketAsync(ticket);
        return updatedTicket;
    }


    public async Task<bool> UploadTicketAttachmentsAsync(int TicketId,List<IFormFile>? TicketAttachments)
    {
        var dt = new DataTable();
        dt.Columns.Add("TicketId", typeof(int));
        dt.Columns.Add("FileName", typeof(string));
        dt.Columns.Add("FileExtension", typeof(string));
        dt.Columns.Add("FileSize", typeof(int));
        dt.Columns.Add("FileAttachment", typeof(byte[]));
        dt.Columns.Add("UploadedDate", typeof(DateTime));
        dt.Columns.Add("UpdatedBy", typeof(int));

        if (TicketAttachments != null)
        {
            foreach (var ticketAttachment in TicketAttachments)
            {
                using var ms = new MemoryStream();
                await ticketAttachment.CopyToAsync(ms);

                // Add a row. If you have a user id in CurrentUser, replace DBNull.Value with the real value.
                dt.Rows.Add(
                    TicketId,
                    ticketAttachment.FileName,
                    Path.GetExtension(ticketAttachment.FileName)?.TrimStart('.') ?? string.Empty,
                    (int)ticketAttachment.Length / 1024,
                    ms.ToArray(),
                    DateTime.UtcNow,
                    _cu.UserId
                );
            }
        }
        return await _ticketRepository.UploadTicketAttachmentsAsync(dt);
    }
    public async Task<bool> UploadCorrespondenceAttachmentsAsync(int CorrespondenceId,int TicketId, List<IFormFile>? CorrespondenceAttachments)
    {
        var dt = new DataTable();
        dt.Columns.Add("TicketId", typeof(int));
        dt.Columns.Add("CorrespondenceId", typeof(int));
        dt.Columns.Add("FileName", typeof(string));
        dt.Columns.Add("FileExtension", typeof(string));
        dt.Columns.Add("FileSize", typeof(int));
        dt.Columns.Add("FileAttachment", typeof(byte[]));
        dt.Columns.Add("UploadedDate", typeof(DateTime));
        dt.Columns.Add("UpdatedBy", typeof(int));

        if (CorrespondenceAttachments != null)
        {
            foreach (var correspondenceAttachment in CorrespondenceAttachments)
            {
                using var ms = new MemoryStream();
                await correspondenceAttachment.CopyToAsync(ms);

                // Add a row. If you have a user id in CurrentUser, replace DBNull.Value with the real value.
                dt.Rows.Add(
                    TicketId,
                    CorrespondenceId,
                    correspondenceAttachment.FileName,
                    Path.GetExtension(correspondenceAttachment.FileName)?.TrimStart('.') ?? string.Empty,
                    (int)correspondenceAttachment.Length / 1024,
                    ms.ToArray(),
                    DateTime.UtcNow,
                    _cu.UserId
                );
            }
        }
        return await _ticketRepository.UploadCorrespondenceAttachmentsAsync(dt);
    }
    public async Task<IEnumerable<TicketAttachmentsResponse>> GetTicketAttachmentsAsync(int TicketId)
    {
        return await _ticketRepository.GetTicketAttachmentsAsync(TicketId);
    }
    public async Task<AttachmentResponse> GetAttachmentAsync(int AttachmentId)
    {
        return await _ticketRepository.GetAttachmentAsync(AttachmentId);
    }
    public async Task<bool> DeleteTicketAttachmentAsync(int attachmentId)
    {
        return await _ticketRepository.DeleteTicketAttachmentAsync(attachmentId);
    }
    public async Task<bool> DeleteCorrespondenceAttachmentAsync(int attachmentId)
    {
        return await _ticketRepository.DeleteCorrespondenceAttachmentAsync(attachmentId);
    }
    public async Task<TicketCorrespondence?> GetByIdAsync(int correspondenceId)
    {
        return await _ticketRepository.GetByIdAsync(correspondenceId);
    }
    public async Task<List<TicketCorrespondence>> GetByTicketIdAsync(int ticketId, string correspondenceType)
    {
        return await _ticketRepository.GetByTicketIdAsync(ticketId, correspondenceType);
    }
    public async Task<IEnumerable<CorrespondenceAttachmentsResponse>> GetCorrespondenceAttachmentsAsync(int CorrespondenceId)
    {
        return await _ticketRepository.GetCorrespondenceAttachmentsAsync(CorrespondenceId);
    }
    public async Task<CorrespondenceAttachmentsResponse> GetCorrespondenceAttachmentAsync(int AttachmentId)
    {
        return await _ticketRepository.GetCorrespondenceAttachmentAsync(AttachmentId);
    }
    public async Task<string> GetDeptManagerNameAsync(int userCode)
    {
        return await _ticketRepository.GetDeptManagerNameAsync(userCode);
    }
    public async Task<TicketCorrespondence?> InsertAsync(TicketCorrespondenceRequest model)
    {
        return await _ticketRepository.InsertAsync(model);
    }
    public async Task<TicketCorrespondence?> UpdateAsync(UpdateTicketCorrespondenceRequest model)
    {
        return await _ticketRepository.UpdateAsync(model);
    }
    public async Task<bool> DeleteAsync(DeleteTicketCorrespondenceRequest model)
    {
        return await _ticketRepository.DeleteAsync(model);
    }
    // 1. Generate the JWT for the email link
    public string GenerateApprovalToken(int TicketId, string RecipientName)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtKey));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256Signature);
 

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, RecipientName),
            new Claim("TicketId", TicketId.ToString()),
            new Claim("Purpose", "TicketApproval") // Prevents token reuse elsewhere
       
        };

        var token = new JwtSecurityToken(
            _jwtIssuer,
            _jwtAudience,
            claims,
            notBefore: DateTime.UtcNow,
                expires: DateTime.UtcNow.AddHours(24),
                signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    // 2. Validate the JWT when the manager clicks the link
    public ClaimsPrincipal? ValidateApprovalToken(string token)
    {
        var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.UTF8.GetBytes(_jwtKey);

        try
        {
            var principal = tokenHandler.ValidateToken(token, new TokenValidationParameters
            {
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = new SymmetricSecurityKey(key),
                ValidateIssuer = true,
                ValidIssuer = _jwtKey,
                ValidateAudience = true,
                ValidAudience = _jwtAudience,
                ValidateLifetime = true,
                ClockSkew = TimeSpan.Zero
            }, out _);

            // Ensure this token was specifically created for ticket approval
            if (principal.FindFirst("Purpose")?.Value != "TicketApproval")
                return null;

            return principal;
        }
        catch
        {
            return null; // Token expired, tampered with, or invalid
        }
    }
}
