using DEEMPPORTAL.Domain;
using DEEMPPORTAL.Domain.Ticket;
using System.Data;
using System.Security.Claims;

namespace DEEMPPORTAL.Application.Ticket;

public interface ITicketRepository
{
    Task<IEnumerable<TicketResponse>> GetAllTicketAsync(int OrgCode, int LocCode, int DeptCode);
    Task<IEnumerable<TicketResponse>> GetFilteredTicketAsync(int UserCode);
    Task<IEnumerable<TicketSelectOptions>> GetAssigneeOptionsAsync(int OrgCode, int LocCode, int DeptCode);
    Task<string> GetDeptManagerNameAsync(int userCode);
    Task<IEnumerable<TicketSelectOptions>> GetDurationUnitOptionsAsync();
    Task<IEnumerable<TicketSelectOptions>> GetModuleOptionsAsync(int OrgCode, int LocCode, int DeptCode);
    Task<IEnumerable<TicketSelectOptions>> GetTicketDepartmentOptionsAsync(int OrgCode, int LocCode);
    Task<IEnumerable<TicketSelectOptions>> GetPriorityOptionsAsync(int OrgCode, int LocCode, int DeptCode);
    Task<IEnumerable<TicketSelectOptions>> GetStatusOptionsAsync(int OrgCode, int LocCode, int DeptCode);
    Task<IEnumerable<TicketSelectOptions>> GetUserOptionsAsync();
    Task<IEnumerable<TicketSelectOptions>> GetTypeOptionsAsync(int OrgCode, int LocCode, int DeptCode, string IsVisible);
    Task<TicketResponse> CreateTicketAsync(CreateTicketParams request);
    Task<bool> SendEmailNotificationAsync(TicketEmailNotification request);
    Task<bool> SendManagementEmailNotificationAsync(EmailNotificationParams request);
    //string GenerateApprovalToken(EmailNotificationParams mapModel);
    //ClaimsPrincipal? ValidateApprovalToken(string token);
    Task<TicketResponse> UpdateTicketAsync(UpdateTicketParams ticket);

    // Accept prepared DataTable representing TVP for upload
    Task<bool> UploadTicketAttachmentsAsync(DataTable ticketAttachment);
    Task<IEnumerable<TicketAttachmentsResponse>> GetTicketAttachmentsAsync(int ticketId);
    Task<AttachmentResponse> GetAttachmentAsync(int AttachmentId);
    Task<bool> DeleteTicketAttachmentAsync(int attachmentId);
    Task<bool> DeleteCorrespondenceAttachmentAsync(int attachmentId);

    //TICKET CORRESPONDENCE
    Task<TicketCorrespondence?> GetByIdAsync(int correspondenceId);

    Task<List<TicketCorrespondence>> GetByTicketIdAsync(int ticketId, string correspondenceType);

    Task<TicketCorrespondence?> InsertAsync(TicketCorrespondenceRequest model);

    Task<TicketCorrespondence?> UpdateAsync(UpdateTicketCorrespondenceRequest model);

    Task<bool> DeleteAsync(DeleteTicketCorrespondenceRequest model);
    Task<bool> UploadCorrespondenceAttachmentsAsync(DataTable dt);
    Task<IEnumerable<CorrespondenceAttachmentsResponse>> GetCorrespondenceAttachmentsAsync(int TicketId);
    Task<CorrespondenceAttachmentsResponse> GetCorrespondenceAttachmentAsync(int attachmentId);
    Task<IEnumerable<TicketSelectOptions>> GetManagmentAuthorizedUserListAsync();
}
