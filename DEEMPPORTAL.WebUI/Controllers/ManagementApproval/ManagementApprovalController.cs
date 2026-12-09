using AutoMapper;
using Azure.Core;
using DEEMPPORTAL.Application.Manage.User;
using DEEMPPORTAL.Application.Shared;
using DEEMPPORTAL.Application.Ticket;
using DEEMPPORTAL.Domain.Manage.User;
using DEEMPPORTAL.Domain.Ticket;
using DEEMPPORTAL.Infrastructure;
using DocumentFormat.OpenXml.EMMA;
using DocumentFormat.OpenXml.ExtendedProperties;
using DocumentFormat.OpenXml.Office2016.Excel;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using DEEMPPORTAL.WebUI.Models;

namespace DEEMPPORTAL.WebUI.Controllers.ManagementApproval
{
    [Route("management-approval")]
    public class ManagementApprovalController(IMapper mapper,IUserService userService,ITicketService ticketService,IFetchOnlyOneService fetchOnlyOneService) : Controller
    {
        private readonly IUserService _userService = userService;
        private readonly ITicketService _ticketService = ticketService;
        private readonly IFetchOnlyOneService _fetchOnlyOneService = fetchOnlyOneService;
        private readonly IMapper _mapper = mapper;
        // POST: /Approval/TakeAction
        [HttpGet("get-approval-url")]
        public Task<IActionResult> GetApprovalUrl(int ticketId,string recipientName)
        {
       
            string jwt =  _ticketService.GenerateApprovalToken(ticketId, recipientName);
            string approvalUrl = $"{Request.Scheme}://{Request.Host}/management-approval?token={Uri.EscapeDataString(jwt)}";
            return Task.FromResult<IActionResult>(Ok(approvalUrl));
        }
        [HttpGet("get-dept-manager-name")]
        public async Task<IActionResult> GetDeptManagerName(int userCode)

        {            
            var managerName = await _ticketService.GetDeptManagerNameAsync(userCode);
            return Ok(managerName);
            
        }
       
        [HttpPost("notify-management-authorized-user")]
        public async Task<IActionResult> NotifyMangementAuthorizedUser(TicketEmailNotificationModel ticket)

        {

            var mapModel = _mapper.Map<EmailNotificationParams>(ticket);

            //var result = await _ticketService.SendManagementEmailNotificationAsync(ticket);
            //var authorizedName = await _fetchOnlyOneService.GetEmployeeFullNameAsync(mapModel.RecipientUserCode);
            //return Ok(result);
            //requestItem.Status = decision; // e.g., "Approved" or "Rejected"
            //requestItem.ApprovedBy = User.Identity?.Name;
            //await _dbContext.SaveChangesAsync();

            //return RedirectToAction("Confirmation");
            //if (result)
            //{
            //    return Ok(new { message = "Email notification sent successfully." });
            //}
            //else
            //{
            //    return BadRequest(new { message = "Failed to send email notification." });
            //}

            
            var emailReceipt = await _ticketService.SendManagementEmailNotificationAsync(mapModel);
            if (emailReceipt)
              
            {
                return Ok(new { message = "Email notification sent successfully." });
            }
            else
            {
                return BadRequest(new { message = "Failed to send email notification." });
            }
            
        }
       
        [HttpGet("get-management-authorized-user-email")]
        public async Task<IActionResult> GetManagementAuthorizedUserEmailId(int userCode)
        {
            var result = await _fetchOnlyOneService.GetManagementAuthorizedUserEmailIdAsync(userCode);

            return Ok(result);

           
        }
        [HttpGet("get-management-authorized-user-fullname")]
        public async Task<IActionResult> GetEmployeeFullName(int userCode)
        {
            var empName = await _fetchOnlyOneService.GetEmployeeFullNameAsync(userCode);

            return Ok(empName);
        }
        [HttpGet("get-management-authorized-user-options")]
        public async Task<IActionResult> GetManagmentAuthorizedUserList()
        {
            var options = await _ticketService.GetManagmentAuthorizedUserListAsync();

            return Ok(options);
        }
        [HttpGet("get-management-authorized-user-decision")]
        public async Task<IActionResult> GetManagmentAuthorizedUserDecision()
        {
            if (User?.Identity?.IsAuthenticated ?? false)
            {

                return View();
            }
            var options = await _ticketService.GetManagmentAuthorizedUserListAsync();

            return Ok(options);
        }
        [HttpGet("")]
        [AllowAnonymous] // Allows entry via the URL token; validated manually below
        public async Task<IActionResult> Index([FromQuery] string token)
        {
           
            if (string.IsNullOrEmpty(token))
                return Unauthorized("Missing approval token.");

            var principal = _ticketService.ValidateApprovalToken(token);
            return View();
            //if (principal == null)
            //    return Ok(principal);
            ////return Unauthorized("This approval link is invalid or has expired.");
            ////return Ok(new
            ////{
            ////    isAuthenticated = User?.Identity?.IsAuthenticated ?? false,
            ////    hasJwtCookie = Request.Cookies.ContainsKey("JwtToken"),
            ////    jwtCookieLength = Request.Cookies["JwtToken"]?.Length ?? 0
            ////});
            ////return View();

            //// Extract trusted TicketId and ManagerId from the verified JWT claims
            //if (principal is ClaimsPrincipal)
            //{
            //    //int ticketId = int.Parse(claimsPrincipal.FindFirst("TicketId")!.Value);
            //    //string managerId = claimsPrincipal.FindFirst(ClaimTypes.NameIdentifier)!.Value;

            //    //var ticket = await _ticketService.GetByIdAsync(ticketId);
            //    //if (ticket == null)
            //    //    return NotFound();

            //    //// Pass the token to the Razor view so the Approve/Disapprove form submits it back
            //    //ViewBag.ApprovalToken = token;
            //    return View();
            //}
            //else
            //{
            //    return Unauthorized("Invalid approval token principal.");
            //}
        }

        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> SubmitDecision(string token, string decision, string remarks)
        {
            var principal = _ticketService.ValidateApprovalToken(token);
            if (principal == null)
                return Unauthorized("Session expired. Please request a new approval link.");

            //string managerId = principal.FindFirst(ClaimTypes.NameIdentifier)!.Value;
            if (principal is ClaimsPrincipal claimsPrincipal)
            {
                int ticketId = int.Parse(claimsPrincipal.FindFirst("TicketId")!.Value);
                string managerId = claimsPrincipal.FindFirst(ClaimTypes.NameIdentifier)!.Value;

                // Optional: Check if ticket is already Approved/Disapproved to enforce one-time use
                //await _ticketRepository.UpdateApprovalStatusAsync(ticketId, managerId, decision, remarks);

                return View("DecisionConfirmed");
            }
            else
            {
                return Unauthorized("Invalid approval token principal.");
            }
        }


    }
}
