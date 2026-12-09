function bindEventHandlers() {
   
    //----------EVENT LISTENERS----------------------------
    //$('#correspondenceListModal').on('show.bs.modal', function () {
    //    const bubble = document.getElementById('draggableBubble');
    //    const modalDialog = document.getElementById('correspondenceModalDialog');

    //    // Get the exact live bounding coordinates of the dragged bubble
    //    const bubbleRect = bubble.getBoundingClientRect();

    //    // Set the modal's horizontal anchor to match the bubble
    //    modalDialog.style.left = `${bubbleRect.left}px`;

    //    // Position the modal right above the chat bubble (subtracting an extra 20px gap)
    //    // You can swap this out if you'd rather map to the bubble's top pixel directly
    //    const modalHeightOffset = 20;
    //    modalDialog.style.bottom = `${window.innerHeight - bubbleRect.top + modalHeightOffset}px`;

    //    // Ensure top standard resets so custom bottom rule is honored cleanly
    //    modalDialog.style.top = 'auto';
    //});
    $("#reviewedDate").on("click", function (e) {
        e.preventDefault()
        $("#reviewedDateHidden").trigger('click', function () {
            $("#reviewedDateHidden").on('change', function (){
                $("#reviewDate").val($(this).val());
            })
        });
    })
    // DOWNLOAD ATTACHMENT
    // Note: downloadAttachment() is defined in ticket.js

    // RESET FILTER
    $("#btnResetFilter").on("click", function () {
        ticketsTable.bootstrapTable("clearFilterControl");
    });

    // COLUMN TOGGLE
    $(".toggle-column").on("change", function () {
        let field = $(this).data("field");
        $(this).is(":checked")
            ? ticketsTable.bootstrapTable("showColumn", field)
            : ticketsTable.bootstrapTable("hideColumn", field);
    });

    // Select item
    $("#userList").on("click", ".dropdown-item", function () {
        let text = $(this).text();
        let value = $(this).data("value");

        $("#editRequestedByName").text(text);
        $("#requestedBy").text(text)
        $("#requestedByCode").val(value);

        $(".dropdown-menu").removeClass("show");
    });

    // Search filter
    $("#userSearchInput").on("keyup", function () {
        let search = $(this).val().toLowerCase();

        $("#userList li").each(function () {
            let text = $(this).text().toLowerCase();
            $(this).toggle(text.includes(search));
        });
    });
    $("#assigneeList").on("click", ".dropdown-item", function () {
        let text = $(this).text();
        let value = $(this).data("value");

        $("#assigneeDropdownSelect").html(text);
        $("#selectAssignee").val(value);
        
        $(".dropdown-menu").removeClass("show");
    });
    $("#selectAssignee").on("change", function () {
        if (selectedTicket.StatusName == 'New') {
            $("#statusCode").val(2);
            $("#statusName").val('Assigned');

        }
    })
    $("#moduleList").on("click", ".dropdown-item", function () {
        let text = $(this).text();
        let value = $(this).data("value");

        $("#moduleDropdownSelect").html(text);

        $("#selectModule").val(value);
        $("#moduleDropdownSelect").val(text);

        $(".dropdown-menu").removeClass("show");
    });

    // Search filter
    $("#assigneeSearchInput").on("keyup", function () {
        let search = $(this).val().toLowerCase();

        $("#assigneeList li").each(function () {
            let text = $(this).text().toLowerCase();
            $(this).toggle(text.includes(search));
        });
    });
    // Search filter
    $("#moduleSearchInput").on("keyup", function (e) {
        e.preventDefault()
        let search = $(this).val().toLowerCase();

        $("#moduleList li").each(function () {
            let text = $(this).text().toLowerCase();
            $(this).toggle(text.includes(search));
        });
    });

    $("#dateTo").on("change", function () {
        if ($("#dateTo").val() && $("#dateFrom").val()) {
            $("#dateFilter").removeClass("disabled");
        } else {
            $("#dateFilter").addClass("disabled");
        }
    });
    //BOUND TO SELECT DEPT COMPONENT
    $("#toggleOrgLoc").on('click', function () {
        $("#orgComponent,#locComponent").removeClass('col-md-4 d-none')
            .addClass('col-md-6');
        $(this).toggle('hide');
       
    });
    $("#toggleOrganization").on('click', function () {
        $("#SelectTicketOrganization")
            .prop('disabled', function (i, value) {
                return !value;
            })
    });
    $("#toggleLocation").on('click', function () {
        $("#SelectTicketLocation")
            .prop('disabled', function (i, value) {
                return !value;
            })
    });
    $("#changeOrganization").on("click", function () {
        $("#selectOrg,#SelectTicketOrganization").toggleClass("d-none");
        $(this).toggleClass("bi bi-pencil bi bi-sign-do-not-enter-fill");
    })
    $("#changeLocation").on("click", function () {
        $("#selectLoc,#SelectTicketLocation").toggleClass("d-none");
        $(this).toggleClass("bi bi-pencil bi bi-sign-do-not-enter-fill");
    })

    $("#openCreateTicketModal").on("click", async function (event) {
        activeModal = 'create-ticket';
        activeAttachmentContainer = 'add';
        selectedFiles = []
        resetCreateTicketForm();
        $("#createTicketModal").modal('show');
       
    });
    $("#createTicketModal").on('hidden.bs.modal', function () {
        resetCreateTicketForm();
    })
    $("#TicketAttachments").on("change", function (e) {
        activeFileSelectorEl = $("#previewContainer");
        let isDuplicated = false;
        if (e.target.files.length > 10) {
            alert(`Please select not more than 10 files`);
            return;
        }
        const filesArray = Array.from(e.target.files); 
        console.log(filesArray)
        const validated = validateAttachmentFiles(filesArray)
        if (!validated.valid) {
            toastr.error(`Invalid files selected`, "Error: Not allowed");
            return;
        }
        if (filesArray.length >= 1) {
            for (let file of filesArray) {
                if (!isValidFileSize(file)) {
                    toastr.error(`Please select a file under 2MB`, "Error");
                    continue;
                }
                else if (checkIfDuplicateFile(file)) {
                    toastr.error(`The file named ${file.name} already selected`, "Error");
                    isDuplicated = true
                    continue;
                } else {
                    selectedFiles.push(file)
                }
            }
        }
     console.log(isDuplicated)
        if (!isDuplicated) {
            handleFiles(filesArray);
        } else return;
    })
   
    $("#editTicketAttachments").on("change", async function (e) {
        let isDuplicated = false;
        if (e.target.files.length > 10) {
            alert(`Please select not more than 10 files`);
            return;
        }
        console.log(e.target.files);
        const filesArray = Array.from(e.target.files);
        const validated = validateAttachmentFiles(filesArray)
        if (!validated.valid) {
            toastr.error(`Invalid files selected`, "Error: Not allowed");
            return;
        }
        if (filesArray.length >= 1) {
            for (let file of filesArray) {
                if (!isValidFileSize(file)) {
                    toastr.error(`Please select a file under 2MB`, "Error");
                    continue;
                }
       
                if (checkIfDuplicateFile(file)) {
                    toastr.error(`The file named ${file.name} already selected`, "Error");
                    isDuplicated = true
                    continue;
                } else {
                    isDuplicated = false;
                    selectedFiles.push(file)
                    //renderFilePreview(file)
                }
            }
        }
        if (!isDuplicated) {
            await uploadTicketAttachments(selectedTicket.TicketId)
            await loadTicketAttachments(selectedTicket.TicketId)
            //handleFiles(filesArray);
            //showTicketAttachmentList(filesArray);
            //renderFilePreview(filesArray)
        } else return;
       
    })
    $("#deleteAttachment").on("click", () => {
        selectedFiles = selectedFiles.filter((f) => f !== file);
        showTicketAttachments(selectedFiles);
        //fileItem.remove();
    });
    $("#dropZone").on("click", (e) => {
        const fileInput = document.getElementById('TicketAttachments');
        try {
            fileInput.showPicker(); // Opens the native OS file picker
        } catch (error) {
            console.error("Picker could not be opened:", error);
        }

    });
    //$("#editDropZone").on("click", () => { editTicketAttachments.click() });

    // File input change
    //$(TicketAttachments).on("change", (e) => {
    //    handleFiles(e.target.files);
    //    console.log(e.target.files)
    //    renderFilePreview(e.target.files)
    //});
    // Drag events
    $("#dropZone").on("dragover", (e) => {
        e.preventDefault();
  
        e.stopPropagation();
        dropZone.classList.add("dragover");
    });

    $("#dropZone").on("dragleave", (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove("dragover");
    });

    $("#dropZone").on("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove("dragover");
        handleFiles(e.originalEvent.dataTransfer.files);
    });
    $(window).on("paste", (e) => {
        // Get items from the clipboard (using originalEvent for jQuery compatibility)
        const items = (e.originalEvent || e).clipboardData.items;
        const pastedFiles = [];

        for (const item of items) {
            if (item.type.indexOf("image") !== -1) {
                const blob = item.getAsFile();
                if (blob) {
                    // Wrap the blob in a File object to give it a name and timestamp
                    const file = new File([blob], `screenshot_${Date.now()}.png`, {
                        type: blob.type,
                    });
                    pastedFiles.push(file);
                }
            }
        }

        if (pastedFiles.length > 0) {
            handleFiles(pastedFiles);
        }
    });
    $("#getTicketAttachmentsId").on('click',  function () {
        console.log(selectedTicket)
        let attachments = getTicketAttachments(selectedTicket.TicketId);
        renderEditFilePreviewFromPath()
    })
    $("#returnToCreateTicketModal").on('click', function () {
           $("#createTicketModal").modal('show');

    })
    $("#isManagementApproval").on("change", function () {
        $("#managementApprovalRequired").toggleClass("d-none", !this.checked);
    });

    // Search as user types
    $("#employeeSearch").on("keyup", function () {
        console.log("enter");
        let keyword = $(this).val().toLowerCase();

        if (keyword.length === 0) {
            $("#employeedropdown").hide();
            return;
        }

        let filtered = employees.filter((emp) =>
            emp.name.toLowerCase().includes(keyword),
        );

        renderDropdown(filtered);
        $("#employeedropdown").show();
    });
    //$("#updateTicket").on("click", async function (event) {
    //    event.preventDefault();

    //    if (!validateFirst()) {
    //        toastr.error("All fields are required!", 'Validation failed', {
    //            timeOut: 3000,
    //        });
    //    } else {

    //        try {

    //        } catch (error) {

    //        }
    //    }
    //});
    $("#cancelUploadAttachment").on("click", function () {
    
        $("#createTicketModal").modal('show');
       
    });
    $("#submitTicket").on("click", async function (event) {

        event.preventDefault();
        if (!validateFirst()) {
            toastr.error("All fields are required!", 'Validation failed', {
                timeOut: 3000,
            });
            return;
        } else {
            await submitNewTicket();
        }
    });
    //$("#addAttachment").on('click', function () {
    //    $("#createTicketModal").modal('show');
    //    $("#TicketAttachments").click();
    //})
    //async function confirmSubmitWithoutAttachment() {
    //    const result = confirm("Are you sure you want to submit this ticket without attachments?");

    //    // Evaluates the user's selection
    //    if (result) {
    //        await submitTicketRequest();
    //    } else {
    //        return; // User canceled the action
    //    }
    //}
    $("#confirmSubmitBtn").on('click', async function () {
        await submitTicketRequest();
    })
    // PREVIEW FILE
    $("#btnPreview").on("click", function () {
        let fileName = $(this)
            .closest(".attachment-item")
            .find(".file-name")
            .text();
        let fileUrl = "/img/" + fileName;

        $("#previewImage, #previewPdf, #previewOther").addClass("d-none");

        if (fileName.match(/\.(jpg|jpeg|png|gif)$/i)) {
            $("#previewImage").attr("src", fileUrl).removeClass("d-none");
        } else if (fileName.match(/\.(pdf)$/i)) {
            $("#previewPdf").attr("src", fileUrl).removeClass("d-none");
        } else {
            $("#previewOther").removeClass("d-none");
        }
        $("#attachmentPreviewContainer").toggleClass("d-none");
    });

    // DELETE FILE
    $(".btnDelete").on("click", function () {
        if (!confirm("Delete this file?")) return;

        let item = $(this).closest(".attachment-item");
        let fileName = item.find(".file-name").text();

        $.post("/Attachment/Delete", { fileName: fileName }, function () {
            item.remove();
        });
    });

    // RENAME FILE
    $(".btnRename").on("click", function () {
        let item = $(this).closest(".attachment-item");

        let newName = item.find(".file-input").val();

        $.post(
            "/Attachment/Rename",
            {
                oldName: item.find(".file-name").text(),
                newName: newName,
            },
            function () {
                item.find(".file-name").text(newName);

                alert("Renamed successfully!");
            },
        );
    });
   
    $("#SelectTicketOrganization").on("change", async function () {
        await getLocationOptions($("#SelectTicketOrganization").val())
            .then(async function () {
                await getDepartmentOptions($("#SelectTicketOrganization").val(), $("#SelectTicketLocation").val());

            });
            
        console.log($(this).val())
        $("#OrgCode").val($(this).val());

    });
    $("#changeOrgLoc").on("click", function () {
        $("#orgComponent,#locComponent").toggleClass('d-none');
    })
    $("#SelectTicketLocation").on("change", async function () {
        await getDepartmentOptions($("#SelectTicketOrganization").val(), $("#SelectTicketLocation").val());
        $("#LocCode").val($(this).val());

    });
    $("#updateTicketBtn").on("click", async function () {
        loadingSubmitEditButton();
        var updateParams = {
            TicketId: selectedTicket.TicketId, //user request
            OrgCode: selectedTicket.OrgCode,
            LocCode: selectedTicket.LocCode,
            DeptCode: selectedTicket.DeptCode,
            TicketNo: selectedTicket.TicketNo,
            RequestedByCode: $("#editRequestedByCode").val() ?? selectedTicket.RequestedByCode,
            RequestedByName: $("#editRequestedByName").val() ?? selectedTicket.RequestedByName,
            RequestedDate: $("#editRequestedDate").val() ?? selectedTicket.RequestedDate,
            TicketSubject: $("#ticketSubject").val() ?? selectedTicket.TicketSubject,
           
            TicketDescription: $("#editTicketDescription").summernote('code'),
            //assignment
            AssignedToCode: $("#assignedToCode").val(), 
            AssignedToName: $("#assignedToName").val(),
            PriorityCode: $("#priorityCode").val(),
            ModuleName: $("#moduleDropdownSelect").html(),
            TaskTypeCode: $("#taskTypeCode").val(),
            TicketDuration: $("#ticketDuration").val(),
            TicketDurationUnit: $("#ticketDurationUnit").val() ? $("#ticketDurationUnit").val() : 'Days',
            StartDate: $("#startDate").val(),
            FinishDate: $("#finishDate").val(),
            StatusCode: $("#statusCode").val(),
            //approval
            ApproveByManager: $("#approveByManager").val() ? true : false,
            IsManagementApproval: $("#isManagementApproval").is('checked'),
            ManagerEmailId: selectedTicket.ManagerEmailId,
            RequestedByEmail: selectedTicket.RequestedByEmail,
            //review and release
            VersionNo: $("#versionNo").val(),
            UpdatedBy: CurrentUser.EMP_NAME, //reviews
            UpdatedDate: $("#updatedDate").val(),
            ReviewedBy: $("#reviewedByName").val(),
            ReviewedDate: $("#reviewedDateHidden").val(),
            Remarks: $("#remarks").val(),
            ManagerEmailId: selectedTicket.ManagerEmailId,
            RequestedByEmail: selectedTicket.RequestedByEmail

        };
        //const updateParams = getUpdateTicketParams();
        console.log(updateParams)
        console.log(Object.keys(updateParams).length)
        //return 1;
        try {

            let response = await $.post(`${gBaseUrl}/update-ticket`, updateParams);
            console.log(response)
            selectedTicket = response;
            //UPDATE THE FORM VALUES ON THE OPEN MODAL
            updateModalFormValues(response)

            ticketsTable.bootstrapTable('updateByUniqueId', {
                id: response.TicketId,
                row: response,
                replace: true
            });
            toastr.success("You have successfully updated ticket " + response.StringTicketId + " details", "Success");
            enableSubmitEditButton();
        } catch (error) {
            toastr.error("Error while updating ticket information. Error: " + error, "Failed");
            enableSubmitEditButton();
        }


    });
      
    ticketsTable.on('click-row.bs.table', async function (e, row, $element, field) {
        
        console.log(claims)
        console.log(CurrentUser.USER_ROLE.includes("Consultant"))
        selectedAttachmentList = '';
        //return;
        console.log(claims)
        if (CurrentUser.USER_ROLE.includes("Management")
            || CurrentUser.USER_ROLE.includes("Manager")
            || CurrentUser.USER_ROLE.includes("Admin")) {
            resetEditMode();
        } else {
            resetUserEditMode();
        }
   
        //{
        selectedFiles = [];
        activeModal = 'edit-ticket'
        activeAttachmentContainer = 'edit';

        selectedTicket = row;
        $("#editTicketModalTitle").empty().append(`${row.StringTicketId}(${row.TicketSubject})`);
        $("#chatModalLabel").empty().append('Correspondences');
        $("#EditAssignedToName").val(row.AssignedToName ?? 'Not yet assigned');
        $("#ticketId").val(row.TicketId);
        $("#deptCode").val(row.DeptCode);
        $("#ticketNo").val(row.TicketNo);

        await getAllSelectOptions();
        await setUserRequestFormValue(row);
        await setAssignmentFormValue(row);
        await setApprovalsFormValue(row);
        await setReviewFormValue(row);

        $editTicketModal.modal('show');
        
        await loadTicketAttachments(row.TicketId);
        //} else {
        //    $("#ticketDetailModal").modal('show');

        //}  


        //$("#editTicketModalTitle").empty().append('Update Ticket - ' + row.StringTicketId + " " + row.TicketSubject);
    });
    //TRIGGER THE ATTACH FILE INPUT FIELD
    $("#addAttachmentBtn").on('click', function (event) {
        event.preventDefault()
        $("#editTicketAttachments").trigger("click");
    });
    //when user click edit button from the User Request Section
    $("#toggleEditUserRequest").on("change", function (event) {
  
        event.preventDefault();
        const switchElement = document.getElementById('toggleEditUserRequest');
        // Check the state (returns true if turned on, false if turned off)
        const isChecked = switchElement.checked;
     
        $("#userRequestEditBtn,#userRequestUpdateBtn").toggleClass('d-none');

        // make the RequestedBy field editable: show the select, hide the display
        $("#displayRequestedByName")
            .toggleClass('form-control-plaintext form-select')
            .prop('disabled', function (i, val) {
                return !val; // Toggles the current state
            });
        //REQUESTED DATE
        $("#displayRequestedDate,#editRequestedDate").toggleClass('d-none');
        $("#editRequestedDate").val(moment(selectedTicket.RequestedDate).format('YYYY-MM-DD'));
       //SUBJECT
        $("#ticketSubject").prop("disabled", function (i, val) {
            return !val;
        });
        $("#ticketSubject").toggleClass('form-control-plaintext form-control');
        //TICKET ATTACHMENTS
       
        
        if (isChecked) {
            $("#attachmentsPreviewContainer").find('.btn-toolbar').removeClass('d-none')
            $('#editTicketDescription').summernote('enable');
            setTimeout(function () {
                $('.dropdown-line-height .dropdown-item[data-value="0.2"]').trigger('click');
            }, 100);
        } else {
            $('#editTicketDescription').summernote('disable');
            $("#attachmentsPreviewContainer").find('.btn-toolbar').addClass('d-none')
        }
        $("#addAttachmentBtn").toggleClass('d-none');
    });

    $("#toggleEditAssignment").on("change", function (event) {
       
        event.preventDefault()
        // Get the element by its ID
        const switchElement = document.getElementById('toggleEditAssignment');

        // Check the state (returns true if turned on, false if turned off)
        const isChecked = switchElement.checked;
        console.log(isChecked)
        $("#assigneeDropdownSelect,#priorityCode,#moduleDropdownSelect,#typeDropdownSelect,#ticketDurationUnit")
            .toggleClass('form-control-plaintext form-select')
            .prop('disabled', function (i, val) {
                return !val; // Toggles the current state
            });
        $("#ticketDuration").prop('disabled', function (i, val) {
            return !val; // Toggles the current state
        });
        $("#startDate,#finishDate").prop('disabled', function (i, val) {
            return !val; // Toggles the current state
        });
        $("#statusCode,#statusName ").toggleClass('d-none');

    });

    $("#toggleEditApprovals").on("change", function () {
      
        $("#approveByManager").toggleClass('form-control-plaintext text-muted form-select')
            .prop('disabled', function (i, val) {
                return !val; // Toggles the current state
            });
        $("#approvalStatus").val('Pending')
    });

    $("#toggleEditReview").on("change", function () {
        $("#reviewedByName").prop('disabled', function (i, val) {
            return !val; // Toggles the current state
        });
        $("#reviewedDate").prop('disabled', function (i, val) {
            return !val; // Toggles the current state
        });
        $("#reviewedDate,#reviewedDateHidden").toggleClass('d-none')
        $("#versionNo").prop('disabled', function (i, val) {
            return !val; // Toggles the current state
        });
        $("#remarks").prop('disabled', function (i, val) {
            return !val; // Toggles the current state
        });
        //$("#internalCorrespondenceField").prop('disabled', function (i, value) {
        //    return !value;
        //})
        //$("#addCorrespondenceBtn").toggleClass('d-none')
        //$("#addCorrespondenceAttachmentBtn").toggleClass('d-none')
        $("#internalCorrespondenceEditElements").toggleClass('d-none')
            $("#internalCorrespondenceField").focus();
        

    });
    

}

function showUpdateTicketUserView() {

}
function showUpdateTicketDevView() {

}
function updateModalFormValues(ticket) {
    setUserRequestFormValue(ticket);
    setAssignmentFormValue(ticket);
    setApprovalsFormValue(ticket);
    setReviewFormValue(ticket);
}
function getUserRequestFieldValues() {
    return {
        TicketId: selectedTicket.TicketId, //user request
        OrgCode: selectedTicket.OrgCode,
        LocCode: selectedTicket.LocCode,
        DeptCode: selectedTicket.DeptCode,
        TicketNo: selectedTicket.TicketNo,
        TicketSubject: $("#ticketSubject").val() ?? selectedTicket.TicketSubject,
        RequestedByCode: $("#editRequestedByCode").val() ?? selectedTicket.RequestedByCode,
        RequestedByName: $("#editRequestedByName").val() ?? selectedTicket.RequestedByName,
        RequestedDate: $("#editRequestedDate").val() ?? selectedTicket.RequestedDate,
        TicketDescription: $("#editTicketDescription").summernote('code'),
    };
}

function getAssignmentFieldValues() {
   
    return {
        AssignedToCode: $("#assignedToCode").val(), //assignment
        AssignedToName: $("#assignedToName").val(),
        PriorityCode: $("#priorityCode").val(),
        ModuleName: $("#moduleName").html(),
        TaskTypeCode: $("#taskTypeCode").val(),
        TicketDuration: $("#ticketDuration").val(),
        TicketDurationUnit: $("#ticketDurationUnit").val() ? $("#ticketDurationUnit").val() : 'Days',
        StartDate: $("#startDate").val(),
        FinishDate: $("#finishDate").val(),
        StatusCode: $("#statusCode").val()
    };
}
function getApprovalFieldValues() {
    return {
        DeptName: $("#deptName").val(),
        ApproveByManager: $("#approveByManager").val() ? true : false,
        IsManagementApproval: $("#isManagementApproval").is('checked'),
        ManagerEmailId: $("#managerEmailId").val(),
        RequestedByEmail: $("#requestedByEmail").val()
    }
}
function getReviewAndReleaseFieldValues() {
    return {
        VersionNo: $("#versionNo").val(),
        UpdatedBy: CurrentUser.EMP_NAME, //reviews
        UpdatedDate: $("#updatedDate").val(),
        ReviewedBy: $("#reviewedByName").val(),
        ReviewedDate: $("#reviewedDateHidden").val(),
        Remarks: $("#remarks").val(),
        ManagerEmailId: selectedTicket.ManagerEmailId,
        RequestedByEmail: selectedTicket.RequestedByEmail
    }
}
function getUpdateTicketParams() {
    const updateTicketParams = {
        ...getUserRequestFieldValues(),
        ...getAssignmentFieldValues(),
        ...getApprovalFieldValues(),
        ...getReviewAndReleaseFieldValues()
    };
    console.log(updateTicketParams)
    return updateTicketParams;
}
async function setUserRequestFormValue(row) {
    $("#ticketSubject").val(row.TicketSubject);
    $("#editRequestedByCode").val(row.RequestedByCode);

    $("#editRequestedByName").val(row.RequestedByName);
    $("#displayRequestedByName").text(row.RequestedByName);
    $("#displayRequestedByName").val(row.RequestedByName);
    $("#displayRequestedDate").val(moment(row.RequestedDate).format("DD-MM-YYYY"));
    $("#editRequestedDate").attr('value',moment(row.RequestedDate).format('YYYY-MM-DD'));
    $('#editTicketDescription').summernote({
        airMode: true,
        disableDragAndDrop: true,
        height: 100,
        focus: false,
        lang: 'en-US',
        lineHeights: ['0.2', '0.3', '0.4', '0.5', '0.6', '0.8', '1.0', '1.2', '1.4', '1.5', '2.0', '3.0'],
        toolbar: [
            ['font', ['bold', 'underline', 'clear']],
            ['fontname', ['fontname']],
            ['fontsize', ['fontsize']],
            ['color', ['color']],
            ['para', ['ul', 'ol', 'paragraph']],
            ['height', ['height']]
            //['insert', ['link', 'picture', 'video']],
        ],
    });
    $("#editTicketDescription").summernote('lineHeight', 0.2);
    $("#editTicketDescription").summernote('code', row.TicketDescription);
    
    $("#editTicketDescription").summernote('disable');
   

    //LEFT SIDE OF THE EDIT MODAL
    //EDIT TICKET STATUS
    console.log(typeof row.StatusName)

    $("#StatusBadge").text(row.StatusName ?? 'New').addClass(getBadgeStatusColor(row.StatusName))
    
    console.log(row.StatusName)
    console.log(row.AssignedToName)
    console.log(row.AssignedToName == '')
    
    //EDIT ASSIGNED TO
    $("#AssignedToNameBadge").text(row.AssignedToCode ? row.AssignedToName : 'Not yet assigned')
        .addClass(row.AssignedToName ? 'bg-main' : 'bg-grey')
    //EDIT EditPriorityBadge TO
    $("#PriorityBadge").text(row.PriorityCode ? row.TicketPriority : 'Low')
        .addClass(getPriorityColor(row.PriorityCode ?? 'Low'))
    //EDIT EditTaskTypeName TO
    $("#TaskTypeBadge").text(row.TaskTypeCode ? row.TaskTypeName : 'Software Bug')
    let ticketCorrespondences = await getTicketCorrespondence(selectedTicket.TicketId, 'User');
    renderUserCorrespondence(ticketCorrespondences);
}
async function setAssignmentFormValue(row) {
    console.log(row)
    //ASSIGNMENT
    //ASSIGNEE
    $("#assignedToCode").val(row.AssignedToCode);
    $("#assignedToName").val(row.AssignedToName);
    $("#assigneeDropdownSelect").html(row.AssignedToName ? row.AssignedToName : 'Not yet assigned');
    //PRIORITY
    $("#priorityCode").val(row.PriorityCode ? row.PriorityCode : 3);
    $("#ticketPriority").val(row.TicketPriority);
    //$("EditTicketPriority").empty().html('High')
    //MODULE
    $("#moduleName").val(row.ModuleName);
    $("#moduleDropdownSelect").html(row.ModuleName ? row.ModuleName : 'None selected');
    //TASKTYPE
    $("#taskTypeCode").val(row.TaskTypeCode ? row.TaskTypeCode : 1);
    $("#taskTypeName").val(row.TaskTypeName ? row.TaskTypeName : 'None selected');
    $("#typeDropdownSelect").html(row.TaskTypeName ? row.TaskTypeName : 'None selected');
    
    //DURATION
    $("#ticketDuration").val(row.TicketDuration ? row.TicketDuration : 0);
    $("#ticketDurationUnit").val(row.TicketDurationUnit ? row.TicketDurationUnit : 'Day');
    //START AND FINISH DATE
    $("#startDate").val(moment(row.StartDate).format("YYYY-MM-DD"));
    $("#finishDate").val(moment(row.FinishDate).format("YYYY-MM-DD"));
    //STATUS
    $("#statusCode").val(row.StatusCode ? row.StatusCode : 3);
    $("#statusName").text(row.StatusName ? row.StatusName : 'New');
    //$("#EditTicketAssignedToNameBadge").text(row.AssignedToName ? row.AssignedToName : 'Not yet assigned');
    const section2 = document.getElementById('toggleEditAssignment');
    $("#statusName").addClass(getStatusColor(row.StatusName ? row.StatusName : 'New'));
}
async function setApprovalsFormValue(row) {
    //APPROVALS
    $("#deptName").val(row.DeptName ? row.DeptName : 'Not yet Updated');
    $("#approveByManager").val(row.ApproveByManager ? 1 : 0);
   
    let deptMngrName = await $.get(`management-approval/get-dept-manager-name`, { userCode: 159 });
    //let deptMngrName = await $.get(`management-approval/get-dept-manager-name`, { orgCode: row.OrgCode, locCode: row.LocCode, deptCode: row.DeptCode, });
    console.log(deptMngrName)
   
    $("#displayDeptMgnrName").text(`Department Manager(${deptMngrName})`);
    $("#isManagementApproval").prop('checked', row.IsManagementApproval ? row.IsManagementApproval : 0);
    $("#managerEmailId").val(row.ManagerEmailId ? row.ManagerEmailId : '');
    $("#requestedByEmail").val(row.RequestedByEmail ? row.RequestedByEmail : '');
    if ($("#isManagementApproval").is(':checked')) {
        $("#managementApprovalRequired").removeClass('d-none')
    }
    $("#approvalStatus").val('Pending');
}
async function setReviewFormValue(row) {
    console.log(row)
    //REVIEW/RELEASE
    //$("#reviewedByName").val(row.ReviewedBy ? row.ReviewedBy : CurrentUser.EMP_NAME)
    $("#reviewedByName").val(row.ReviewedBy ? row.ReviewedBy : '')

    $("#reviewedDate").val(row.ReviewedDate ? moment(row.ReviewedDate).format('L') : 'Not yet reviewed');
    //$("#reviewedDateHidden").val(row.ReviewedDate ? moment(row.ReviewedDate).format('LL') : '');
   
    //$("#reviewedDate").val(row.Reviewed_Date ? row.reviewDate : moment().format("YYYY-MM-DD"));
    $("#versionNo").val(row.VersionNo ? row.VersionNo : '');
    $("#remarks").val(row.Remarks ? row.Remarks : '');

    $("#updatedBy").val(row.UpdatedBy);
    $("#updatedDate").val(row.UpdatedDate);
    $("#stringTicketId").val(row.StringTicketId ? row.StringTicketId : '');
    let internalCorrespondences = await getTicketCorrespondence(row.TicketId, 'Internal');
    renderInternalCorrespondence(internalCorrespondences);
 
    //await showCorrespondenceAttachmentList();
}
//RESETS THE EDIT TICKET MODAL FORM FIELDS AND TOGGLE BUTTON TO ITS INITIAL STATE
function resetUserEditMode() {
    const section1 = document.getElementById('toggleEditUserRequest');
    const s1 = section1.checked;
    if (s1) {
        $("#toggleEditUserRequest").prop('checked', false).trigger('change');
    }
 
}
function resetEditMode() {
    const section1 = document.getElementById('toggleEditUserRequest');
    const section2 = document.getElementById('toggleEditAssignment');
    const section3 = document.getElementById('toggleEditApprovals');
    const section4 = document.getElementById('toggleEditReview');

    let s1 = null
    let s2 = null
    let s3 = null;
    let s4 = null;
    if (section1) {
        s1 = section1.checked;
    } 
    if (section2) {
        s2 = section2.checked;
    } 
    if (section3) {
        s3 = section3.checked;
    } 
    if (section4) {
        s4 = section4.checked;
    } 

    if (s1) {
        $("#toggleEditUserRequest").prop('checked', false).trigger('change');
    }
   
    if (s2) {
        $("#toggleEditAssignment").prop('checked', false).trigger('change');
    }
   
    if (s3) {
        $("#toggleEditApprovals").prop('checked', false).trigger('change');
    }
   
    if (s4) {
        $("#toggleEditReview").prop('checked', false).trigger('change');
    }
}

function getBadgeStatusColor(status) {
    switch (status) {
        case 'New': return 'bg-dark';
            break;
        case null: return 'd-none';
            break;
        case 'Assigned': return 'bg-danger';
            break;
        case 'In Progress': return 'bg-primary';
            break;
        case 'Testing': return 'bg-secondary';
            break;
        case 'Pending User': return 'bg-warning';
            break;
        case 'Pending Third Party': return 'bg-warning';
            break;
        case 'On Hold': return 'bg-warning ';
            break;
        case 'Resolved': return 'bg-success';
            break;
        case 'Closed': return 'bg-dark';
            break;
        case 'Cancelled': return 'bg-dark';
            break;
        default: return '';
            break;
    }
}
function getPriorityColor(priorityLevel) {
    switch (priorityLevel) {
        case 1: return 'bg-success';
            break;
        case 2: return 'bg-info';
            break;
        case 3: return 'bg-danger';
            break;
        default: return 'bg-success'

    }
}
function getStatusColor(status) {
    switch (status) {
        case 'New': return 'bg-black';
            break;
        case null: return 'd-none';
            break;
        case 'Assigned': return 'bg-danger';
            break;
        case 'In Progress': return 'bg-primary';
            break;
        case 'Testing': return 'bg-secondary';
            break;
        case 'Pending User': return 'bg-warning dark';
            break;
        case 'Pending Third Party': return 'bg-warning dark';
            break;
        case 'On Hold': return 'bg-warning dark';
            break;
        case 'Resolved': return 'bg-success text-white';
            break;
        case 'Closed': return 'bg-dark text-white';
            break;
        case 'Cancelled': return 'text-muted';
            break;
        default: return '';
            break;
    }
}

