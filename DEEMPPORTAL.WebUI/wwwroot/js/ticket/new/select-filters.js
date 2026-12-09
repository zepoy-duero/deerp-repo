$(async function () {
    try {
        await getUserOptions(1, 1, 9)
        await getAssigneeOptions(1, 1, 9)
        await getPriorityOptions(1, 1, 9);
        await getModuleOptions(1, 1, 9);
        await getTypeOptions(1, 1, 9)
        await getDurationUnitOptions(1, 1, 9);
        await getStatusOptions(1, 1, 9);
        createManagerApprovalStatusOptions();

    } catch (err) {
        toastr.error("There is an error on the server", "Error");
    }
})
async function getOrganizationOptions() {
    let organizations = await $.get(`support/employee-directory/getAllOrganizationList`);
    console.log(organizations)
    createTicketSelectOptions("select-organization", organizations);

    let selectedOrg = $("#select-organization").val();

    await getLocationOptions(selectedOrg)
}
async function getLocationOptions(selectedOrg) {
    const filteredLoc = await $.get(`support/employee-directory/getFilteredLocationList`, {
        OrgCode: selectedOrg
    });
    console.log(filteredLoc)
    createTicketSelectOptions("select-location", filteredLoc);
    let selectedLoc = $("#select-location").val();
    await getDepartmentOptions(selectedOrg, selectedLoc)
}
//OPTIONS FOR COMBOS
async function getDepartmentOptions(OrgCode, LocCode) {
    itr = 0;
    departmentOptions = await $.get(`${gBaseUrl}/get-ticket-department-options`, {
        OrgCode,
        LocCode
    });
    console.log(departmentOptions)
    createTicketSelectOptions('select-department', departmentOptions)

}
async function getAssigneeOptions(OrgCode, LocCode, DeptCode) {
    let usersOptions = await $.get(`${gBaseUrl}/get-assignee-options`, {
        OrgCode,
        LocCode,
        DeptCode,
    });
    console.log(usersOptions)
    let options = "";
    usersOptions.forEach(function (i) {
        if (i.TEXT != '') {
            options += `<li onclick="assigneeSelected(event)" class="dropdown-item" data-value="${i.VALUE}"> ${i.TEXT} </li >`;
        }
    });

    $("#assigneeList").empty().append(options);
}
function createTicketSelectOptions(selector, data) {
    let html = ``;
    switch (selector) {
        case "select-organization":
            for (const item of data) {
                if (item.VALUE == 1) html += `<option selected value="${item.VALUE}">${item.TEXT}</option>`
                else html += `<option value="${item.VALUE}">${item.TEXT}</option>`
            }
            $("#select-organization").empty().append(html);
            break;
        case "select-location":
            let org_code = $('#select-organization').val();
            for (const item of data) {
                if (item.VALUE == 1) html += `<option selected value="${item.VALUE}">${item.TEXT}</option>`

                else html += `<option value="${item.VALUE}">${item.TEXT}</option>`
            }
            $("#select-location").empty().append(html);
            break;
        case "select-department":
            for (const item of data) {
                if (item.VALUE == 9) html += `<option selected value="${item.VALUE}">${item.TEXT}</option>`
                else html += `<option value="${item.VALUE}">${item.TEXT}</option>`
            }
            $("#select-department").empty().append(html);
            break;
    }
}
async function getTicketRequestedByOptions() {
    let usersOptions = await $.get(`${gBaseUrl}/get-user-options`);
    let options = `<option  data-value=""> ${CurrentUser.EMP_NAME} </option >`;

    usersOptions.forEach(function (i) {
        if (i.TEXT != '') {
            options += `<option  data-value="${i.VALUE}"> ${i.TEXT} </option >`;
        }
    });

    return options;
}
async function getUserOptions() {
    let usersOptions = await $.get(`${gBaseUrl}/get-user-options`);
    let options = "";

    usersOptions.forEach(function (i) {
        if (i.TEXT != '') {
            options += `<li onclick="requestedBySelected(event)" class="dropdown-item" data-value="${i.VALUE}">${i.TEXT}</li>`;
        }

    });

    $("#userList").empty().append(options);
    $("#requestedByNameList").append(options)
    //$("#filterRequestedByName").append(options)
}
async function getPriorityOptions(OrgCode, LocCode, DeptCode) {
    let priorityOptions = await $.get(`${gBaseUrl}/get-priority-options`, {
        OrgCode,
        LocCode,
        DeptCode,
    });
    console.log(priorityOptions);
    let options = "";
    priorityOptions.forEach(function (i) {
        options += `<option value="${i.VALUE}"> ${i.TEXT} </option>`;
    });

    $("#priorityCode").empty().append(options);

}
async function getModuleOptions(OrgCode, LocCode, DeptCode) {
    let moduleOptions = await $.get(`${gBaseUrl}/get-module-options`, {
        OrgCode,
        LocCode,
        DeptCode,
    });
    let options = "";
    moduleOptions.forEach(function (i) {
        options += `<li onclick="moduleSelected(event)" class="dropdown-item text-truncate" data-value="${i.VALUE}">${i.TEXT}</li>`;
    });

    $("#moduleList").empty().append(options);
}
async function getDurationUnitOptions() {
    let durationUnitOptions = await $.get(
        `${gBaseUrl}/get-duration-unit-options`,
    );
    console.log(durationUnitOptions)
    let options = "";

    durationUnitOptions.forEach(function (i) {
        options += `<option value="${i.TEXT}"> ${i.TEXT} </option>`;

    });

    $("#ticketDurationUnit").empty().append(options);
}
async function getStatusOptions(OrgCode, LocCode, DeptCode) {
    let statusOptions = await $.get(`${gBaseUrl}/get-status-options`, {
        OrgCode,
        LocCode,
        DeptCode,
    });
    let options = "";
    statusOptions.forEach(function (i) {
        options += `<option value="${i.VALUE}"> ${i.TEXT} </option>`;
    });

    $("#statusCode").empty().append(options);
    $("#filterStatus").append(options);
}
async function getTypeOptions(OrgCode, LocCode, DeptCode,) {
    let IsVisible = (activeModal == 'create-ticket') ? 'Y' : 'N'
    let typeOptions = await $.get(`${gBaseUrl}/get-type-options`, {
        OrgCode,
        LocCode,
        DeptCode,
        IsVisible
    });
    let options = "";
    let listOptions = "";
    console.log(IsVisible)
    //ONLY SHOW LIMITED OPTION TO THE USER


    typeOptions.forEach(function (i) {
        options += `<option value="${i.VALUE}"> ${i.TEXT} </option>`;
        listOptions += `<li onclick="tasktypeSelected(event)" class="dropdown-item text-truncate" data-value="${i.VALUE}">${i.TEXT}</li>`;
    });


    $("#typeList").empty().append(listOptions);
    $("#TaskTypeCode").empty().append(options);
}