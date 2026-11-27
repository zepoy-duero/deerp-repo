const gBaseApprovalUrl = "/management-approval"
$(async function () {
    $('#notifyManagementAuthorizedUserBtn').on('click', async function () {
        await notifyManagementAuthorizedUser();
    });
});


async function notifyManagementAuthorizedUser() {
    const managementEmailParams = generateManagementEmailNotificationParams();
    const response = await $.get('/management-approval/notify-management-authorized-user',
        {
            params: managementEmailParams,
        });
    if (response.success) {
        toastr.success('Notification sent to the management authorized user successfully.');
    } else {
        toastr.error('Failed to send notification to the management authorized user.');
    }
}
async function generateManagementEmailNotificationParams() {
    let userCode = $("#ManagementAssignedAuthority").val();
    const ManagementAuthorizedUserEmail = await $.get(`${gBaseApprovalUrl}/get-management-authorized-user-email`, { userCode: userCode });
    const ManagementAuthorizedUserFullName = await $.get(`${gBaseApprovalUrl}/get-management-authorized-user-fullname`, { userCode: userCode });

    let params = {
        TicketId: selectedTicket.TicketId,
        StringTicketId: selectedTicket.StringTicketId,
        ManagerEmailId: 'jeffvil@dahbashi.com',
        //ManagerEmailId: ManagementAuthorizedUserEmail,
        Sender: 'info@dahbashi.com',
        //Recipient: ManagementAuthorizedUserEmail,
        Recipient: 'jeffvil@dahbashi.com',
        CarbonCopy: 'jeffvil@dahbashi.com',
        BlindCarbonCopy: 'radhika@dahbashi.com',
        RecipientName: ManagementAuthorizedUserFullName,
        ReceipientUserCode: userCode,
        Subject: `New Ticket for Review and Approval - ${selectedTicket.StringTicketId}`,
        Body: `<html>
                 <body style=""font-family: Arial, sans-serif; line-height: 1.6; color: #333333; margin: 0; padding: 20px;"">
                     <!-- Main Wrapper -->
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f4f6f8; padding: 30px 15px;">
    <tr>
      <td align="center">

        <!-- Email Card Container -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.06); border: 1px solid #e1e4e8;">

          <!-- Header -->
          <tr>
            <td style="background-color: #1e293b; padding: 24px 32px; color: #ffffff;">
              <p style="margin: 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8; font-weight: 600;">Action Required</p>
              <h1 style="margin: 6px 0 0 0; font-size: 20px; font-weight: 600; color: #ffffff;">Ticket Approval Request</h1>
            </td>
          </tr>

          <!-- Intro Message -->
          <tr>
            <td style="padding: 32px 32px 20px 32px; color: #334155; font-size: 15px; line-height: 1.6;">
              <p style="margin: 0 0 16px 0;">Dear <strong>${ManagementAuthorizedUserFullName}</strong></p>
              <p style="margin: 0;">A new ticket has been submitted and requires your review and authorization before our team can proceed.</p>
            </td>
          </tr>

          <!-- Ticket Summary Box 
          <tr>
            <td style="padding: 0 32px 24px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size: 14px; color: #334155;">
                      <tr>
                        <td style="padding: 6px 0; color: #64748b; width: 130px;"><strong>Ticket ID:</strong></td>
                        <td style="padding: 6px 0; font-weight: 600; color: #0f172a;">#{{Ticket_ID}}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #64748b;"><strong>Subject:</strong></td>
                        <td style="padding: 6px 0; color: #0f172a;">{{Ticket_Subject}}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #64748b;"><strong>Requested By:</strong></td>
                        <td style="padding: 6px 0; color: #0f172a;">{{Requester_Name}} ({{Department}})</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #64748b;"><strong>Priority:</strong></td>
                        <td style="padding: 6px 0;">
                          <span style="background-color: #fef3c7; color: #b45309; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">{{Priority_Level}}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #64748b; vertical-align: top;"><strong>Description:</strong></td>
                        <td style="padding: 6px 0; color: #334155; line-height: 1.5;">{{Ticket_Description_Summary}}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          -->
         

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 20px 32px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #64748b; line-height: 1.5;">
              
              <p style="margin: 0;">Click the link below to review the ticket:<br>
                <a href="{{Review_Ticket_URL}}" style="color: #2563eb; text-decoration: underline; word-break: break-all;">{{Review_Ticket_URL}}</a>
              </p>
            </td>
          </tr>

        </table>
        <!-- End Email Card Container -->

      </td>
    </tr>
  </table>
  </body>
  </html>`,

    }
  
 
    return params;
}