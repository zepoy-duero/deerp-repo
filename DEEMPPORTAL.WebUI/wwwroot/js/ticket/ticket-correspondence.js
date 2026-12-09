
var correspondence = null
var correspondenceAction = 'create';
var correspondenceIdSelected = null;
var isFileDuplicated = false;


function bindCorrespondenceHandlers() {

    $("#clearUserCorrespondenceBtn").on('click', function () {
        $("#userCorrespondenceField").val("");
        $("#userCorrespondenceAttachmentSelectedFileContainer").empty()

    })
    $("#clearDevCorrespondenceBtn").on('click', function () {
        $("#devCorrespondenceField").val("");
        $("#devCorrespondenceAttachmentSelectedFileContainer").empty()
    })
    $("#clearInternalCorrespondenceBtn").on('click', function () {
        $("#internalCorrespondenceField").val("");
        $("#internalCorrespondenceAttachmentSelectedFileContainer").empty()
    })

    $("#devTicketCorrespondenceOffcanvas").on('show.bs.offcanvas', async function () {
        let ticketCorrespondences = await getTicketCorrespondence(selectedTicket.TicketId, 'User');
        console.log(ticketCorrespondences)
        await renderDevCorrespondence(ticketCorrespondences);
       
    });

    $("#postInternalCorrespondenceBtn").on("click", async function (e) {
        e.preventDefault();
        
        if (correspondenceAction == 'create') {
            
            let param = {
                TicketId: selectedTicket.TicketId,
                Message: $("#internalCorrespondenceField").val(),
                CreatedByCode: CurrentUser.USER_CODE,
                CorrespondenceType: 'Internal'
            }
   
            if (!$("#internalCorrespondenceField").val()) {

                alert("Please enter a message.");

                $("#internalCorrespondenceField").focus();

                return;
            } else {
                loadingSubmitCorrBtn("#postInternalCorrespondenceBtn");
                let response = await createCorrespondence(param);
                console.log(response)
                if (!response.success) {

                    failedCorrespondenceAlert(response.message)
                    enableSubmitCorrBtn("#postInternalCorrespondenceBtn");

                } else {
                    let successMsg = 'You have successfully posted a ticket correspondence'
                    successCorrespondenceAlert(successMsg);

                    // Clear textarea and refresh list
              
                    $("#internalCorrespondenceField").val("");
                    $("#internalCorrespondenceAttachmentSelectedFileContainer").empty();
                    let internalCorrespondences = await getTicketCorrespondence(selectedTicket.TicketId, 'Internal');
                    await renderInternalCorrespondence(internalCorrespondences);
                    enableSubmitCorrBtn("#postInternalCorrespondenceBtn");
                }
            }

        } else {
           
            let updateParam = {
                CorrespondenceId: correspondence.CorrespondenceId,
                Message: $("#internalCorrespondenceField").val(),
                UpdatedBy: CurrentUser.USER_CODE
            };
            if (!updateParam.Message) {
                alert("Please enter a message.");
                $("#internalCorrespondenceField").focus();
                return;
            } else {
                await updateCorrespondence(updateParam);
            }
        }
    });
    $("#postDevCorrespondenceBtn").on("click", async function (e) {
        e.preventDefault();
        if (correspondenceAction == 'create') {
            let param = {
                TicketId: selectedTicket.TicketId,
                Message: $("#devCorrespondenceField").val(),
                CreatedByCode: CurrentUser.USER_CODE,
                CorrespondenceType: 'User'
            }
   
            if (!$("#devCorrespondenceField").val()) {

                alert("Please enter a message.");

                $("#devCorrespondenceField").focus();

                return;
            } else {
                loadingSubmitCorrBtn("#postDevCorrespondenceBtn");
                let response = await createCorrespondence(param);
                if (!response.success) {

                    failedCorrespondenceAlert(response.message)
                    enableSubmitCorrBtn("#postDevCorrespondenceBtn")
                } else {
                    let successMsg = 'You have successfully posted a ticket correspondence'
                    successCorrespondenceAlert(successMsg);

                    // Clear textarea and refresh list
              
                    $("#devCorrespondenceField").val("");
                    $("#devCorrespondenceAttachmentSelectedFileContainer").empty();
                    let ticketCorrespondences = await getTicketCorrespondence(selectedTicket.TicketId, 'User');

                    await renderDevCorrespondence(ticketCorrespondences);
                    enableSubmitCorrBtn("#postDevCorrespondenceBtn")
                }
            }

        } else {
           
            let updateParam = {
                CorrespondenceId: correspondence.CorrespondenceId,
                Message: $("#devCorrespondenceField").val(),
                UpdatedBy: CurrentUser.USER_CODE
            };
            if (!updateParam.Message) {

                alert("Please enter a message.");

                $("#devCorrespondenceField").focus();

                return;
            } else {
                await updateCorrespondence(updateParam);
            }

        }
    });
    $("#postUserCorrespondenceBtn").on("click", async function (e) {
        e.preventDefault();
        if (correspondenceAction == 'create') {
            let param = {
                TicketId: selectedTicket.TicketId,
                Message: $("#userCorrespondenceField").val(),
                CreatedByCode: CurrentUser.USER_CODE,
                CorrespondenceType: 'User'
            }
   
            if (!$("#userCorrespondenceField").val()) {

                alert("Please enter a message.");

                $("#userCorrespondenceField").focus();

                return;
            } else {
                loadingSubmitCorrBtn("#postUserCorrespondenceBtn")
                let response = await createCorrespondence(param);
                if (!response) {

                    failedCorrespondenceAlert(response.message)
                    enableSubmitCorrBtn("#postUserCorrespondenceBtn")
                } else {                 
                    let successMsg = 'You have successfully posted a ticket correspondence'
                    successCorrespondenceAlert(successMsg);
                    // Clear textarea and refresh list
                    $("#userCorrespondenceField").val("");
                    $("#userCorrespondenceAttachmentSelectedFileContainer").empty();
                    let ticketCorrespondences = await getTicketCorrespondence(selectedTicket.TicketId, 'User');
                    await renderUserCorrespondence(ticketCorrespondences);
                    enableSubmitCorrBtn("#postUserCorrespondenceBtn")
                }
            }

        } else {
           
            let updateParam = {
                CorrespondenceId: correspondence.CorrespondenceId,
                Message: $("#userCorrespondenceField").val(),
                UpdatedBy: CurrentUser.USER_CODE
            };
            if (!updateParam.Message) {

                alert("Please enter a message.");

                $("#userCorrespondenceField").focus();

                return;
            } else {
                await updateCorrespondence(updateParam);
            }

        }
    });
    //when a user clicked the New Correspondence btn
    $("#addCorrespondenceBtn").on('click', function (e) {
        e.preventDefault()
        correspondenceAction = 'create';
        $("#txtCorrespondence").val('').focus();
        $("#correspondenceInputArea").removeClass('d-none')
        $("#internalCorrespondenceField").focus();
        $("#postCorrespondenceBtn").empty().append('Post');
    });
    //CLEAR TEXTAREA
    $("#clearCorrespondenceBtn").on('click', function () {
        $("#txtCorrespondence").val('');
    });
    $("#addUserCorrespondenceAttachmentBtn").on('click', function (event) {
        event.preventDefault()
        $("#userCorrespondenceAttachmentInput").trigger('click')
       
    }); 
    $("#addInternalCorrespondenceAttachmentBtn").on('click', function (event) {
        event.preventDefault()
        selectedFiles = [];
        $("#internalCorrespondenceAttachmentInput").trigger('click');
       
       
    }); 
    $("#addDevCorrespondenceAttachmentBtn").on('click', function (event) {
        event.preventDefault()
        selectedFiles = [];
        $("#devCorrespondenceAttachmentInput").trigger('click');
       
       
    }); 
    //event listener that triggers when user selected file attachments
    $("#userCorrespondenceAttachmentInput").on("change", function (e) {
        let isDuplicated = false;
        activeFileSelectorEl = $("#userCorrespondenceAttachmentSelectedFileContainer");
        //activeFileSelectorEl.empty();
        selectedAttachmentList = ''
        if (e.target.files.length > 10) {
            alert(`Please select not more than 10 files`);
            return;
        }
        const filesArray = Array.from(e.target.files);


        const validated = validateAttachmentFiles(filesArray)
        if (!validated.valid) {
            toastr.error(`Invalid files selected`, "Error: Not allowed");
            return;
        }

        //return;
        if (filesArray.length >= 1) {
            for (let i = 0; i < filesArray.length; i++) {
                console.log(checkIfDuplicateFile(filesArray[i]))
                console.log(filesArray[i])
                console.log(selectedFiles)
                if (!isValidFileSize(filesArray[i])) {
                    toastr.error(`Please select a file under 2MB`, "Error");
                    continue;
                }
                else if (checkIfDuplicateFile(filesArray[i])) {
                    toastr.error(`The file named ${filesArray[i].name} already selected`, "Error");
                    isDuplicated = true
                    continue;
                } else {
                    selectedFiles.push(filesArray[i])
                    renderCorrespondenceFilePreview(filesArray[i]);
                    //attachmentList += renderCorrAttachmentFile(file)

                    //renderCorrAttachmentFile(filesArray[i], i)
                }
            }
        }
        //$("#userCorrespondenceAttachmentSelectedFileContainer").append(selectedAttachmentList);
        //handleFiles(filesArray)

    })
    $("#devCorrespondenceAttachmentInput").on("change", function (e) {
        let attachmentList = "";
        activeFileSelectorEl = $("#devCorrespondenceAttachmentSelectedFileContainer");
        let isDuplicated = false;
        if (e.target.files.length > 10) {
            alert(`Please select not more than 10 files`);
            return;
        }
        const filesArray = Array.from(e.target.files);
        console.log(filesArray);
        
        const validated = validateAttachmentFiles(filesArray)
        if (!validated.valid) {
            toastr.error(`Invalid files selected`, "Error: Not allowed");
            return;
        }
       
        //return;
        if (filesArray.length >= 1) {
            for (let i = 0; i < filesArray.length; i++) {
                console.log(checkIfDuplicateFile(filesArray[i]))
                console.log(filesArray[i])
                console.log(selectedFiles)
                if (!isValidFileSize(filesArray[i])) {
                    toastr.error(`Please select a file under 2MB`, "Error");
                    continue;
                }
                else if (checkIfDuplicateFile(filesArray[i])) {
                    toastr.error(`The file named ${filesArray[i].name} already selected`, "Error");
                    isDuplicated = true
                    continue;
                } else {
                    selectedFiles.push(filesArray[i])
                    renderCorrespondenceFilePreview(filesArray[i])
                    //attachmentList += renderCorrAttachmentFile(file)
                    //$("#devCorrespondenceAttachmentSelectedFileContainer").append(renderCorrAttachmentFile(file, index));
                }
            }
          
        }
        //$("#devCorrespondenceAttachmentSelectedFileContainer").append(attachmentList);
    })
   
    $("#internalCorrespondenceAttachmentInput").on("change", function (e) {
        let isDuplicated = false;
        let attachmentList = "";
        activeFileSelectorEl = $("#internalCorrespondenceAttachmentSelectedFileContainer");
        if (e.target.files.length > 10) {
            alert(`Please select not more than 10 files`);
            return;
        }
        const filesArray = Array.from(e.target.files);
        console.log(filesArray);
        
        const validated = validateAttachmentFiles(filesArray)
        if (!validated.valid) {
            toastr.error(`Invalid files selected`, "Error: Not allowed");
            return;
        }
       
        //return;
        if (filesArray.length >= 1) {
            for (let i = 0; i < filesArray.length; i++) {
                console.log(checkIfDuplicateFile(filesArray[i]))
                console.log(filesArray[i])
                console.log(selectedFiles)
                if (!isValidFileSize(filesArray[i])) {
                    toastr.error(`Please select a file under 2MB`, "Error");
                    continue;
                }
                else if (checkIfDuplicateFile(filesArray[i])) {
                    toastr.error(`The file named ${filesArray[i].name} already selected`, "Error");
                    isDuplicated = true
                    continue;
                } else {
                    selectedFiles.push(filesArray[i])
                    renderCorrespondenceFilePreview(filesArray[i])
                    //attachmentList += renderCorrAttachmentFile(file)
                    //$("#internalCorrespondenceAttachmentSelectedFileContainer").append(renderCorrAttachmentFile(file,index));
                }
            }
      
        }
       
    })
    $("#corrAttachmentDropZone").on("click", (e) => {
        const fileInput = document.getElementById('correspondenceAttachmentInput');
        try {
            fileInput.showPicker(); // Opens the native OS file picker
        } catch (error) {
            console.error("Picker could not be opened:", error);
        }

    });
    $("#corrAttachmentDropZone").on("dragover", (e) => {
        e.preventDefault();
        corrAttachmentDropZone.classList.add("dragover");
    });

    $("#corrAttachmentDropZone").on("dragleave", () => {
        corrAttachmentDropZone.classList.remove("dragover");
    });

    $("#corrAttachmentDropZone").on("drop", (e) => {
        e.preventDefault();
        corrAttachmentDropZone.classList.remove("dragover");
        handleFiles(e.dataTransfer.files);
    });
    $("#devTicketCorrespondenceOffcanvas").on("shown.bs.offcanvas", function () {
        
        scrollToNewestCorr();
        
    })
}
function renderCorrespondenceFilePreview(file) {
    console.log(file)
    const fileItem = document.createElement("div");
    fileItem.className = "file-preview-item py-3";
    fileItem.setAttribute('type', 'button');
    //fileItem.setAttribute('onclick', 'showPreview(event)');

    const fileInfo = document.createElement("div");
    fileInfo.className = "file-info";

    // File Icon or Thumbnail
    let iconElement;

    if (file.type === "image/png") {
        iconElement = document.createElement("img");
        iconElement.className = "file-icon";
        //if (activeAttachmentContainer == 'add') {
        iconElement.src = URL.createObjectURL(file);
        //} else {
        //    iconElement.src = file.url;
        //}

    } else {
        iconElement = document.createElement("img");
        iconElement.className = "file-icon";

        if (file.type === "application/pdf") {
            iconElement.src = "https://cdn-icons-png.flaticon.com/512/337/337946.png";
        } else {
            iconElement.src = "https://cdn-icons-png.flaticon.com/512/732/732220.png";
        }
    }

    const fileName = document.createElement("div");
    console.log(fileName)
    fileName.innerHTML = `
            <div><strong>${file.name}</strong></div>
            <small class="text-muted">${(file.size / 1024).toFixed(2)} KB</small>
        `;

    fileInfo.appendChild(iconElement);
    fileInfo.appendChild(fileName);

    // Remove Button
    const removeBtn = document.createElement("button");
    removeBtn.className = "btn btn-sm btn-outline-danger";
    removeBtn.innerText = "Remove";

    removeBtn.addEventListener("click", () => {
        selectedFiles = selectedFiles.filter((f) => f !== file);
        fileItem.remove();
    });

    fileItem.appendChild(fileInfo);
    fileItem.appendChild(removeBtn);

    activeFileSelectorEl.append(fileItem);
    //activeFileSelectorEl.append(fileItem);
}
function scrollToNewestCorr() {
    const offcanvasEl = document.getElementById('devTicketCorrespondenceOffcanvas');
    const scrollableBody = offcanvasEl.querySelector('.card-body');
    console.log(scrollableBody.scrollHeight)
    if (scrollableBody) {
        scrollableBody.scrollTo({
            top: scrollableBody.scrollHeight,
            behavior: 'smooth' // Change to 'instant' if you want no animation on open
        });
    }
}
async function loadUserCorrespondence() {
    let ticketCorrespondences = await getTicketCorrespondence(selectedTicket.TicketId, 'User');
    await renderUserCorrespondence(ticketCorrespondences);
}
function failedCorrespondenceAlert(errorMsg) {
    toastr.error("Message: " + errorMsg, "Error");
}
function successCorrespondenceAlert(successMsg) {
    toastr.success(successMsg, 'Success')
}
// FUNCTIONS
async function createCorrespondence(param) {
    try {
        let response = await $.ajax({
            url: "/MyTickets/ticket-correspondence",
            type: "POST",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(param),
            dataType: "json"
        });
        console.log(response.data)
        if (!response.success) {
            failedCorrespondenceAlert(response.message);
            return;
        } 
        else {
            try {
                await uploadCorrespondenceAttachments(response.data.CorrespondenceId)
            } catch (error) {
                toastr.error("Message:"+ error,'Error uploading correspondence attachments')
            }
          
        }
        
        await getTicketCorrespondence(selectedTicket.TicketId, param.CorrespondenceType);
        //$('#userCorrespondenceContainer').scrollTop(0);
        //$('#devCorrespondenceContainer').scrollTop(0);
        //$('#internalCorrespondenceContainer').scrollTop(0);
        return response;
       
    } catch (error) {
        return error;
        console.error("Error posting correspondence:", error);
        $("#correspondenceAlert")
            .removeClass("d-none alert-success")
            .addClass("alert-danger")
            .text("Failed to post correspondence.");
    }
}
function correspondenceSelected(item) {
    //console.log(event)
    console.log(item);
    console.log(document.getElementById("toggleEditReview").checked)
    //console.log(event.target.innerHTML);
    correspondence = item;
    correspondenceAction = 'edit'
    $("#txtCorrespondence").val(item.Message)
    $("#txtCorrespondence").focus({ focusVisible: true });
    $("#correspondenceInputArea").removeClass('d-none')
    $("#postUserCorrespondenceBtn").empty().append('Update');
}
async function updateCorrespondence(param) {

    $.ajax({
        url:
            `/MyTickets/ticket-correspondence/${param.CorrespondenceId}`,
        type: "PUT",
        contentType: "application/json",
        data: JSON.stringify({
            correspondenceId: param.CorrespondenceId,
            message: param.Message,
            updatedBy:CurrentUser.USER_CODE
        }),

        success: async function (response) {

            if (!response.success) {
                
                $("#correspondenceAlert")
                    .removeClass('d-none')
                    .empty()
                    .append(`
                 <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <strong>Error! - ${response.Message}</strong> Failed to updated the correspondence...
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
               </div>`);
                return;
            } else {
        
                $("#correspondenceAlert")
                    .removeClass('d-none')
                    .empty()
                    .append(`
                 <div class="alert alert-success alert-dismissible fade show" role="alert">
                <strong>Successful!</strong> Correspondence updated successfully..
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
               </div> `);
              
                // Clear textarea and refresh list
                $("#txtCorrespondence").val("");
                console.log(selectedTicket)
                let correspondenceType = selectedTicket.RequestedByCode == CurrentUser.USER_CODE ? 'User' : 'Internal'
                await getTicketCorrespondence(selectedTicket.TicketId, correspondenceType);
            
            }

            console.log(
                "Updated:",
                response.data
            );

        },

        error: function (xhr) {

            console.error(
                xhr.responseText
            );

        }
    });
}
// Wrap inside an async function
async function renderUserCorrespondence(correspondences) {
    const $userCorrespondence = $('#userCorrespondenceContainer');
    $userCorrespondence.empty();
    // 1. Fetch all attachments in parallel while preserving array order
    const attachmentLists = await Promise.all(
        correspondences.map(item => getCorrespondenceAttachmentList(item.CorrespondenceId))
    );

    if (!correspondences || correspondences.length === 0) {

        $userCorrespondence.append(`
            <div class="text-center text-muted py-5">
                <i class="bi bi-chat-square-text fs-1 d-block mb-2"></i>
                <div>No correspondence yet.</div>
            </div>
        `);

    } else {
        // 2. Append to the DOM sequentially in the exact order
        correspondences.forEach((item, index) => {
       
            const attachmentsHtml = attachmentLists[index];
    
            if (item.CreatedByCode === CurrentUser.USER_CODE) {
                $userCorrespondence.append(`
                <!-- Normal User Message -->
                 <div class="d-flex msg-agent mb-4 align-items-start flex-row-reverse">

                    <div class="w-75">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="fw-bold small text-dark">${item.CreatedByName} 
                                 <!-- <span class="text-primary font-monospace fw-normal">(${item.CreatedByRole})</span> -->
                            </span>
                            <span class="text-muted small">${formatCorrespondenceDate(item.CreatedDate)}</span>
                        </div>
                         <textarea class="form-control-plaintext mb-1 fs-6 rounded-2 bg-main-75 text-white" style="field-sizing: content; cursor: pointer;border-radius: 1rem 0 1rem 1rem !important;" readonly>${item.Message}</textarea>
                        <div class="d-flex flex-row">
                            ${attachmentsHtml}
                        </div>
                    </div>
                   <div class="avatar bg-main text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 40px; height: 40px; min-width: 40px;">
                        <i class="bi bi-headset"></i>
                    </div>
                </div>
                </div>
            `);
            } else {
                $userCorrespondence.append(`
                <!-- Dept Message -->
                

                <div class="d-flex msg-customer mb-4 align-items-start">
                    <div class="avatar bg-secondary rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 40px; height: 40px; min-width: 40px;">
                        <i class="bi bi-person-fill"></i>
                    </div>
                    <div class="w-75">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="fw-bold small text-dark">${item.CreatedByName}
                                 <!-- <span class="text-muted font-monospace fw-normal">(Me)</span> -->
                             </span>
                            <span class="text-muted small">${formatCorrespondenceDate(item.CreatedDate)}</span>
                        </div>
                        <textarea disabled class="form-control-plaintext mb-1 fs-6 rounded-2" style="border-radius: 0rem 1rem 1rem 1rem !important;field-sizing: content; cursor: pointer;" readonly>${item.Message}</textarea>
                        <div class="d-flex flex-row">
                            ${attachmentsHtml}
                        </div>
                    </div>
                </div>
            `);
            }
        });
    }
}

async function renderDevCorrespondence(correspondences) {
    const $devCorrespondence = $('#devCorrespondenceContainer');
    $devCorrespondence.empty();
    // 1. Fetch all attachments in parallel while preserving array order
    const attachmentLists = await Promise.all(
        correspondences.map(item => getCorrespondenceAttachmentList(item.CorrespondenceId))
    );

    if (!correspondences || correspondences.length === 0) {

        $devCorrespondence.append(`
            <div class="text-center text-muted py-5">
                <i class="bi bi-chat-square-text fs-1 d-block mb-2"></i>
                <div>No correspondence yet.</div>
            </div>
        `);

    } else {
        // 2. Append to the DOM sequentially in the exact order
        correspondences.forEach((item, index) => {

            const attachmentsHtml = attachmentLists[index];

            if (item.CreatedByCode === CurrentUser.USER_CODE) {
                $devCorrespondence.append(`
                <!-- Normal User Message -->
                <div class="d-flex msg-agent mb-4 align-items-start flex-row-reverse">
                     
                    <div class="w-75">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="fw-bold small text-dark">${item.CreatedByName} 
                                 <!-- <span class="text-primary font-monospace fw-normal">(${item.CreatedByRole})</span> -->
                            </span>
                            <span class="text-muted small">${formatCorrespondenceDate(item.CreatedDate)}</span>
                        </div>
                         <textarea class="form-control-plaintext mb-1 fs-6 rounded-2 bg-main-75 text-white" style="field-sizing: content; cursor: pointer;border-radius: 1rem 0 1rem 1rem !important;" readonly>${item.Message}</textarea>
                        <div class="d-flex flex-row">
                            ${attachmentsHtml}
                        </div>
                    </div>
                   <div class="avatar bg-main text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 40px; height: 40px; min-width: 40px;">
                        <i class="bi bi-headset"></i>
                    </div>
                </div>
            `);
            } else {
                $devCorrespondence.append(`
                <!-- Dept Message -->
                

                <div class="d-flex msg-customer mb-4 align-items-start">
                    <div class="avatar bg-secondary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 40px; height: 40px; min-width: 40px;">
                        <i class="bi bi-person-fill"></i>
                    </div>
                    <div class="w-75">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="fw-bold small text-dark">${item.CreatedByName}
                                 <!-- <span class="text-muted font-monospace fw-normal">(Me)</span> -->
                                 </span>
                            <span class="text-muted small">${formatCorrespondenceDate(item.CreatedDate)}</span>
                        </div>
                        <textarea disabled class="form-control-plaintext mb-1 fs-6 rounded-2" style="border-radius: 0rem 1rem 1rem 1rem !important;field-sizing: content; cursor: pointer;" readonly>${item.Message}</textarea>
                        <div class="d-flex flex-row">
                            ${attachmentsHtml}
                        </div>
                    </div>
                </div>
            `);
            }
        });
    }
}
async function renderInternalCorrespondence(correspondences) {
    const $internalCorrespondenceContainer =  $('#internalCorrespondenceContainer');

    $internalCorrespondenceContainer.empty();

    // 1. Fetch all attachments in parallel while preserving array order
    const attachmentLists = await Promise.all(
        correspondences.map(item => getCorrespondenceAttachmentList(item.CorrespondenceId))
    );

    if (!correspondences || correspondences.length === 0) {

        $internalCorrespondenceContainer.append(`
            <div class="text-center text-muted py-5">
                <i class="bi bi-chat-square-text fs-1 d-block mb-2"></i>
                <div>No correspondence yet.</div>
            </div>
        `);

    } else {
        $("#internalCorrespondenceContainer").css({
            "max-height": "300px !important",
            "overflow-y": "scroll"
        });
        // 2. Append to the DOM sequentially in the exact order
        correspondences.forEach((item, index) => {

            const attachmentsHtml = attachmentLists[index];

            if (item.CreatedByCode === CurrentUser.USER_CODE) {
                $internalCorrespondenceContainer.append(`
                <!-- Normal User Message -->
              
                <div class="d-flex msg-agent mb-4 align-items-start flex-row-reverse">
                     
                    <div class="w-75">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="fw-bold small text-dark">${item.CreatedByName} 
                                 <!-- <span class="text-primary font-monospace fw-normal">(${item.CreatedByRole})</span> -->
                            </span>
                            <span class="text-muted small">${formatCorrespondenceDate(item.CreatedDate)}</span>
                        </div>
                         <textarea class="form-control-plaintext mb-1 fs-6 rounded-2 bg-main-75 text-white" style="field-sizing: content; cursor: pointer;border-radius: 1rem 0 1rem 1rem !important;" readonly>${item.Message}</textarea>
                        <div class="d-flex flex-row">
                            ${attachmentsHtml}
                        </div>
                    </div>
                   <div class="avatar bg-main text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 40px; height: 40px; min-width: 40px;">
                        <i class="bi bi-headset"></i>
                    </div>
                </div>
               
            `);
            } else {
                $internalCorrespondenceContainer.append(`
                <!-- Dept Message -->
               

                 <div class="d-flex msg-customer mb-4 align-items-start">
                    <div class="avatar bg-secondary rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 40px; height: 40px; min-width: 40px;">
                        <i class="bi bi-person-fill"></i>
                    </div>
                    <div class="w-75">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="fw-bold small text-dark">${item.CreatedByName}
                                 <!-- <span class="text-muted font-monospace fw-normal">(Me)</span> -->
                             </span>
                            <span class="text-muted small">${formatCorrespondenceDate(item.CreatedDate)}</span>
                        </div>
                        <textarea disabled class="form-control-plaintext mb-1 fs-6 rounded-2" style="border-radius: 0rem 1rem 1rem 1rem !important;field-sizing: content; cursor: pointer;" readonly>${item.Message}</textarea>
                        <div class="d-flex flex-row">
                            ${attachmentsHtml}
                        </div>
                    </div>
                </div>
            `);
            }
        });
    }
}
async function getTicketCorrespondence(ticketId, correspondenceType) {
    console.log(ticketId, correspondenceType)
    try {
        const correspondenceResponse = await $.get(`/MyTickets/ticket-correspondence/ticketId/${ticketId}`, {
            ticketId: ticketId,
            correspondenceType: correspondenceType
        });

        let data = correspondenceResponse.data;
        return data;
        //renderTicketCorrespondence(data, correspondenceType);
    } catch (error) {
        console.error("Error fetching ticket correspondence:", error);
    }
}
async function uploadCorrespondenceAttachments(CorrespondenceId) {
    if (selectedFiles.length >= 1) {
        //loadingUploadAttachmentButton();
        const data = new FormData();
        Array.from(selectedFiles).forEach((file) => {
            // Use the exact same key name to append multiple files as an array
            data.append('CorrespondenceAttachments', file);
        });
        data.append("CorrespondenceId", CorrespondenceId);
        data.append("TicketId", selectedTicket.TicketId);
        try {
            //let response = await $.post(`${gBaseUrl}/upload-ticket-attachments?TicketId=${TicketId}`,data)
            let response = await $.ajax({
                url: 'MyTickets/ticket-correspondence/upload-attachment',
                type: 'POST',
                data: data,
                contentType: false,
                processData: false
            });

            if (response.isSuccess) {
                console.log(response.isSuccess);
                return true;
            } else {
                return false;
            }
        } catch (error) {
            console.error(error);
            toastr.error('Upload failed: ' + error.statusText);
            return false;
        } finally {
            enableSubmitButton();
        }
    } else {
        enableSubmitButton();
        return true;
    }
}
function renderSelectedAttachment(file) {
        console.log(file)
        const fileItem = document.createElement("div");
        fileItem.className = "file-preview-item";
        fileItem.setAttribute('type', 'button');
        //fileItem.setAttribute('onclick', 'showPreview(event)');

        const fileInfo = document.createElement("div");
        fileInfo.className = "file-info";

        // File Icon or Thumbnail
        let iconElement;

        if (file.type === "image/png") {
            iconElement = document.createElement("img");
            iconElement.className = "file-icon";
            if (activeAttachmentContainer == 'add') {
                iconElement.src = URL.createObjectURL(file);
            } else {
                iconElement.src = file.url;
            }

        } else {
            iconElement = document.createElement("img");
            iconElement.className = "file-icon";

            if (file.type === "application/pdf") {
                iconElement.src = "https://cdn-icons-png.flaticon.com/512/337/337946.png";
            } else {
                iconElement.src = "https://cdn-icons-png.flaticon.com/512/732/732220.png";
            }
        }

        const fileName = document.createElement("div");
        console.log(fileName)
        fileName.innerHTML = `
                <div><strong>${file.name}</strong></div>
                <small class="text-muted">${(file.size / 1024).toFixed(2)} KB</small>
            `;

        fileInfo.appendChild(iconElement);
        fileInfo.appendChild(fileName);

        // Remove Button
        const removeBtn = document.createElement("button");
        removeBtn.className = "btn btn-sm btn-outline-danger";
        removeBtn.innerText = "Remove";

        removeBtn.addEventListener("click", () => {
            selectedFiles = selectedFiles.filter((f) => f !== file);
            fileItem.remove();
        });

        fileItem.appendChild(fileInfo);
        fileItem.appendChild(removeBtn);

    return fileItem;
}
async function getCorrespondenceAttachmentList(CorrespondenceId) {
    correspondenceIdSelected = CorrespondenceId;
    let corrAttachments = await $.get('/MyTickets/ticket-correspondence/get-attachments', { CorrespondenceId: CorrespondenceId })
    let attachmentList = '';

    if (corrAttachments.length >= 1) {
        corrAttachments.forEach(function (i) {
            let imgThumbnail = '';
            
            if (i.FileExtension.trim() === 'pdf') imgThumbnail = `img/pdf-icon.png`;
            else if (i.FileExtension.trim() === 'xlsx' || i.FileExtension === 'xls') imgThumbnail = `img/excel-icon.png`;
            else if (i.FileExtension.trim() === 'docs') imgThumbnail = `img/docs-icon.png`;
            else if (i.FileExtension.trim() === 'txt') imgThumbnail = `img/textfile-icon.png`;
            else {
                imgThumbnail = `img/image-icon.png`;
            }
            attachmentList += `<div class="mt-2 me-2 d-flex align-items-center bg-white border rounded p-1 shadow-sm w-25"> 
                <div class="bg-light text-secondary rounded d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;"> 
                    <img class="file-icon" style="width: 25px;height:25px;" src="${imgThumbnail}"> 
                </div> 
                <div class="flex-grow-1 text-start w-75 ms-2"> 
                    <div style="cursor: pointer;" class="text-decoration-underline d-block text-truncate text-small fw-bold text-main" onclick="viewCorrespondenceAttachment(${i.AttachmentId})"> 
                        ${i.FileName} 
                    </div> 
                    <div class="text-muted" style="font-size: 8px !important;"> 
                        ${i.FileSize} KB 
                    </div> 
                </div>
                
            </div>`;
        });

    }
    
    
    return attachmentList;
}
function renderDatabaseFilePreview(base64Data, fileName, mimeType, isLocalFile=false) {
    if (!base64Data) return;

    // 1. Convert Base64 string from VARBINARY column into a safe local blob URL
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mimeType });
    const fileUrl = URL.createObjectURL(blob);

    // 2. Extract extension
    const fileExtension = fileName.split('.').pop().toLowerCase();
    console.log(fileExtension)
    // 3. Update modal title with current file name
    $('#preview-filename').text('Preview: ' + fileName);

    let previewHtml = null;

    // 4. Route based on File Type
    if (fileExtension === 'pdf') {
        // PDF Handling (Native browser rendering)
        previewHtml = `<iframe src="${fileUrl}" class="w-100 h-100" style="border:none; min-height: 500px;"></iframe>`;
    } else if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(fileExtension)) {
        // Image Handling (Fixed syntax error on class quote closure)
        previewHtml = `<img src="${fileUrl}" class="img-fluid" style="max-height: 100%; object-fit: contain;" alt="Preview">`;
    } else {
        // Fallback for unhandled files
        previewHtml = `
            <div class="text-center p-5">
                <h5>Preview unavailable for this file format (.${fileExtension})</h5>
                <a href="${fileUrl}" download="${fileName}" class="btn btn-secondary mt-2">Download File Instead</a>
            </div>`;
    }

    // Inject into DOM
    $('#file-preview-zone').empty().html(previewHtml);

    // Open the modal
    //$("#editTicketModal").modal('hide');
    $('#filePreviewModal').modal('show');
    $("#filePreviewModal").on('hidden.bs.modal', function () {
        $("#editTicketModal").modal('show');
    });

    // Memory Cleanup Event Hook
    //$('#filePreviewModal').off('hidden.bs.modal').on('hidden.bs.modal', function () {
    //    // ONLY revoke if it's a locally generated Blob URL to prevent breaking DB download links
    //    if (isLocalFile && fileUrl.startsWith('blob:')) {
    //        URL.revokeObjectURL(fileUrl);
    //    }
    //    $('#file-preview-zone').empty();
    //});

}
async function deleteCorrespondenceAttachment(attachmentId) {
    console.log(attachmentId)
    if (!attachmentId) {
        toastr.error("Missing attachment ID.", "Error");
        return false;
    }

    // Confirm before delete
    if (!confirm("Are you sure you want to delete this attachment?")) {
        return false;
    }
    try {
        const response = await $.ajax({
            url: `/MyTickets/ticket-correspondence/delete-attachment?attachmentId=${attachmentId}`,
            type: 'POST'
        });

        if (response.success) {
            toastr.success("Attachment deleted successfully.", "Success");
            const element = document.querySelector(`[data-attachment-id="${attachmentId}"]`);
            if (element) {
                element.remove();
            }
            // Remove UI element
            //$(`[data-attachment-id="${attachmentId}"]`).fadeOut(300, function () {
            //    $(this).remove();
            //});

            return true;
        } else {
            toastr.error(response.message || "Failed to delete attachment.", "Error");
            return false;
        }
    } catch (error) {
        console.error("Delete attachment error:", error);
        toastr.error("An error occurred while deleting the attachment.", "Error");
        return false;
    }
}
async function viewCorrespondenceAttachment(attachmentId) {
   
    console.log(attachmentId)
    try {
        // 1. Fetch the absolute latest list of attachments to find our specific file metadata
        // (This saves an extra API call since we can grab it from your existing endpoint structure)
        let fileData = await $.get(`/MyTickets/ticket-correspondence/get-attachment`, {
            AttachmentId: attachmentId
        });
        let mimeType = getMimeTypeByExtension(fileData.FileName)
        renderDatabaseFilePreview(fileData.FileAttachment, fileData.FileName, mimeType);
        

    } catch (error) {
        console.error("Error loading file preview:", error);
        alert("An error occurred while attempting to preview the file.");
    }
}
async function downloadCorrespondenceAttachment(attachmentId) {

    const file = await $.get(`/MyTickets/ticket-correspondence/get-attachment`, { AttachmentId: attachmentId });

    let fileName = file.FileName;
    let dataUrl = `data:${getMimeTypeByExtension(file.FileName)};base64,${file.FileAttachment}`;
    if (!fileName || !dataUrl) {
        console.error("File name and data URL are required.");
        toastr.error("Missing file information.", "Error");
        return;
    }

    try {
        // Convert data URL to blob
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        console.log(response)
        // Create download link
        const url = window.URL.createObjectURL(blob);
        console.log(url)
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        toastr.success(`Downloaded: ${fileName}`, "Success");
    } catch (error) {
        console.error("Download error:", error);
        toastr.error("Failed to download file.", "Error");
    }
}
function formatMessage(message) {

    if (!message) {
        return '';
    }

    return escapeHtml(message)
        .replace(/\r\n/g, '<br>')
        .replace(/\n/g, '<br>');
}
function formatCorrespondenceDate(dateValue) {

    return moment(dateValue).format('LLL');
    
}

function renderCorrAttachmentFile(i, index) {
 


        
            let imgThumbnail = '';
            console.log(i.type)
            if (i.type.trim() === 'pdf') imgThumbnail = `img/pdf-icon.png`;
            else if (i.type.trim() === 'xlsx' || i.type === 'xls') imgThumbnail = `img/excel-icon.png`;
            else if (i.type.trim() === 'docs') imgThumbnail = `img/docs-icon.png`;
            else if (i.type.trim() === 'txt') imgThumbnail = `img/textfile-icon.png`;
            else {
                imgThumbnail = `img/image-icon.png`;
    }
    selectedAttachmentList += ` <div class="file-preview-item p-2 position-relative" data-attachment-id="${index}">
                                 <button type="button"
                                      class="btn-close position-absolute top-0 start-100 translate-middle bg-danger border border-light rounded-circle p-2"
                                      aria-label="Remove file"
                                     onclick="this.parentElement.remove()">
                             </button>
                                <div class="file-info">

                                    <img class="file-icon" src="${imgThumbnail}">

                                    <div class="p-2">
                                        <div title="${i.name}" style="cursor: pointer; max-width: auto !important;" class="d-block text-decoration-underline fw-bold small text-primary text-truncate">

                                           ${i.name}

                                        </div>
                                        <small class="text-muted text-small mt-0">${(i.size / 1024).toFixed(2)}KB</small>
                                    </div>
                                </div>
                                
                            </div>`
    
            //selectedAttachmentList += `<div class="mt-2 me-2 col-3 align-items-center bg-white border rounded p-1 w-50 shadow-sm position-relative"> 
            //                   
            //<div class="bg-light text-secondary rounded d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
            //        <img class="file-icon" style="width: 25px;height:25px;" src="${imgThumbnail}"> 
            //    </div> 
            //    <div class="flex-grow-1 text-start w-75 ms-2"> 
            //        <div style="cursor: pointer;" class="text-decoration-underline d-block text-truncate small fw-bold text-main mb-0"> 
            //            ${i.name} 
            //        </div> 
            //        <small class="text-muted mt-0"> 
            //            ${(i.size / 1024).toFixed(2) } KB 
            //        </small> 
            //    </div>
                
            //</div>`;
   
}
function handleCorrAttachmentFiles(files) {
    let attachmentList = '';
    for (let file of files) {
        if (!isValidFileType(file)) {
            alert(`Invalid file type: ${file.name}`);
            continue;
        }

        //selectedFiles.push(file);
        attachmentList += renderSelectedAttachment(file);
        

    }
    $("#correspondenceAttachmentSelectedFileContainer").append(attachmentList);
    $("#devCorrespondenceAttachmentSelectedFileContainer").append(attachmentList);
    $("#internalCorrespondenceAttachmentSelectedFileContainer").append(attachmentList);

    // Clear the native file input safely — avoid referencing an undefined variable.
    // Try by id first, then by common selector as fallback.
    const fileInput = document.getElementById("correspondenceAttachmentInput") || document.querySelector('input[type="file"][name="files"]');
    if (fileInput) {
        try {
            fileInput.value = "";
        } catch (e) {
            // Some older browsers or custom inputs might throw; ignore silently.
            console.warn("Could not clear file input value", e);
        }
    }
}
function loadingSubmitCorrBtn(btnSelector) {
    $(btnSelector).prop('disabled', true).empty().append(`<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                Submitting...`);
}
function enableSubmitCorrBtn(btnSelector) {
    $(btnSelector).prop('disabled', false).empty().append('Post');
}
//function removeSelectedAttachment(){
//    selectedFiles = selectedFiles.filter((f) => f !== file);
//    fileItem.remove();
//}