using Azure.Core;
using DEEMPPORTAL.Application.Manage.User;
using DEEMPPORTAL.Application.Shared;
using DEEMPPORTAL.Application.Ticket;
using DEEMPPORTAL.Domain.Ticket;
using Microsoft.AspNetCore.Mvc;

namespace DEEMPPORTAL.WebUI.Controllers.ManagementApproval
{
    [Route("management-approval")]
    public class ManagementApprovalController(IUserService userService,ITicketService ticketService,IFetchOnlyOneService fetchOnlyOneService) : Controller
    {
        private readonly IUserService _userService = userService;
        private readonly ITicketService _ticketService = ticketService;
        private readonly IFetchOnlyOneService _fetchOnlyOneService = fetchOnlyOneService;

        // POST: /Approval/TakeAction
        [HttpPost("notify-management-authorized-user")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> NotifyMangementAuthorizedUser(EmailNotificationParams ticket)

        {
           
            var result = await _ticketService.SendManagementEmailNotificationAsync(ticket);

            return Ok(result);
            //requestItem.Status = decision; // e.g., "Approved" or "Rejected"
            //requestItem.ApprovedBy = User.Identity?.Name;
            //await _dbContext.SaveChangesAsync();

            //return RedirectToAction("Confirmation");
        }
        [HttpGet("get-management-authorized-user-email")]
        public async Task<IActionResult> GetManagementAuthorizedUserEmailId(int userCode)
        {
            var result = await _fetchOnlyOneService.GetManagementAuthorizedUserEmailIdAsync(userCode);

            return Ok(result);

           
        }
        [HttpGet("notify-management-authorized-user")]
        public async Task<IActionResult> GetEmployeeFullName(int userCode)
        {
            var empName = await _fetchOnlyOneService.GetEmployeeFullNameAsync(userCode);

            return Ok(empName);
        }
    }
}
