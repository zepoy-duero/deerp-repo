const gBaseApprovalUrl = "/management-approval"
let managementApprovalPageUrl = '';
$(async function () {
    
    await loadManagementAuthorizedUserOptions();
    $('#notifyManagementAuthorizedUserBtn').on('click', async function () {
        try {
            await notifyManagementAuthorizedUser();
        } catch (err) {
            console.log(err)
        }

    });
    
});

async function loadManagementAuthorizedUserOptions() {
    let options = await $.get(`${gBaseApprovalUrl}/get-management-authorized-user-options`);
    createManagementUserSelectOptions('ManagementAssignedAuthority', options);
}
async function notifyManagementAuthorizedUser() {

    
    
    const managementEmailParams = await generateManagementEmailNotificationParams();
   
    const reviewUrl = await $.get(`${gBaseApprovalUrl}/get-approval-url`, { ticketId: selectedTicket.TicketId, recipientName: managementEmailParams.RecipientName });
    //managementApprovalPageUrl = reviewUrl;
    console.log(reviewUrl);
    //showManagementApprovalPageLink(reviewUrl);
    //const windowFeatures = 'width=800,height=600,noopener,noreferrer';
    //window.open(reviewUrl, '_blank', windowFeatures);

    ////return;
    //const response = await $.post(`${gBaseApprovalUrl}/notify-management-authorized-user`,'jeffvil@dahbashi.com');
    const response = await $.post(`${gBaseApprovalUrl}/notify-management-authorized-user`,managementEmailParams);
   
        console.log(response)
    if (response.success) {
        toastr.success('Notification sent to the management authorized user successfully.');
    } else {
        toastr.error('Failed to send notification to the management authorized user.');
    }
}
function createManagementUserSelectOptions(selector, data) {
    let html = ``;
    for (const item of data) {
      html += `<option value="${item.VALUE}">${item.TEXT}</option>`
    }
    $("#"+selector).empty().append(html);
}
function showManagementApprovalPageLink(link) {
    console.log(link)
    let managementApprovalLink = `<a id="reviewTicket" href="${link}">Review Ticket</a>`;
    $("#managementApprovalLink").empty().append(managementApprovalLink);
    $("#reviewTicket").on("click", function (event) {
        event.preventDefault(); // Stops the link from opening in the current tab
        //console.log($(this.href))
        // Specifying width and height forces a new window instead of a tab
        const windowFeatures = 'width=800,height=600,noopener,noreferrer';
        window.open(link, '_blank', windowFeatures);
    })
    
}
async function generateManagementEmailNotificationParams() {
    let userCode = $("#ManagementAssignedAuthority").val();
    let ManagementAuthorizedUserEmail = await $.get(`${gBaseApprovalUrl}/get-management-authorized-user-email`, { userCode: userCode });
    let ManagementAuthorizedUserFullName = await $.get(`${gBaseApprovalUrl}/get-management-authorized-user-fullname`, { userCode: userCode });
    //let ManagementAuthorizedUserFullName = 'Saleem'
    console.log(ManagementAuthorizedUserEmail);
    console.log(ManagementAuthorizedUserFullName);
    let params = {
        TicketId: selectedTicket.TicketId,
        StringTicketId: selectedTicket.StringTicketId,
        ManagerEmailId: 'jeffvil@dahbashi.com',
        //ManagerEmailId: ManagementAuthorizedUserEmail,
        Sender: 'info@dahbashi.com',
        RecipientEmailId: 'jeffvil@dahbashi.com',
        RecipientName: ManagementAuthorizedUserFullName,
        //Recipient: ManagementAuthorizedUserEmail,
        Recipient: 'jeffvil@dahbashi.com',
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
                        <td style="padding: 6px 0; font-weight: 600; color: #0f172a;">${selectedTicket.StringTicketId}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #64748b;"><strong>Subject:</strong></td>
                        <td style="padding: 6px 0; color: #0f172a;">${selectedTicket.TicketSubject}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #64748b;"><strong>Requested By:</strong></td>
                        <td style="padding: 6px 0; color: #0f172a;">${selectedTicket.RequestedByName}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #64748b;"><strong>Priority:</strong></td>
                        <td style="padding: 6px 0;">
                          <span style="background-color: #fef3c7; color: #b45309; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">${selectedTicket.TicketPriority}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #64748b; vertical-align: top;"><strong>Description:</strong></td>
                        <td style="padding: 6px 0; color: #334155; line-height: 1.5;">${selectedTicket.TicketDescription}</td>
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
              <a class="btn btn-main " id="reviewTicket" href="${managementApprovalPageUrl}" type="button">Review Ticket</a>
                <!--
                <a href=""${managementApprovalPageUrl}"" style="color: #2563eb; text-decoration: underline; word-break: break-all;">{{Review_Ticket_URL}}</a> 
                -->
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
        CarbonCopy: 'jeffvil@dahbashi.com',
        BlindCarbonCopy: 'radhika@dahbashi.com',

    }
  
 
    return params;
}