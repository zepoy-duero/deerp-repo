using Dapper;
using DEEMPPORTAL.Application.Support.EmployeeDirectoryService;
using DEEMPPORTAL.Common;
using DEEMPPORTAL.Domain;
using DEEMPPORTAL.Domain.Manage.User;
using DEEMPPORTAL.Domain.Support;
using Microsoft.Data.SqlClient;
using System.Data;

namespace DEEMPPORTAL.Infrastructure;

public class EmployeeDirectoryRepository(ConnectionPool cp, CurrentUser cu) : IEmployeeDirectoryRepository
{

    private readonly ConnectionPool _cp = cp;
    private readonly CurrentUser _cu = cu;

    public async Task<IEnumerable<EmployeeDirectoryResponse>> GetAllEmployeeDirectoryAsync(
     int orgCode,
     int locCode,
     int deptCode,
     string status
      )
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "TEST_CLOUD_v1_ERP_EMPLOYEE_DIRECTORY_sel";
        var parameters = new
        {
            ORG_CODE = orgCode,
            LOC_CODE = locCode,
            DEPT_CODE = deptCode,
            STATUS = status

        };


        var data = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        //var data = await multi.ReadAsync<EmployeeDirectoryResponse>();
        //var totalCount = await multi.ReadFirstAsync<int>();

        await conn.CloseAsync();

        return data;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> GetAllEmployeeFirefightersAsync(
     int orgCode,
     int locCode,
     int deptCode
      )
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "CLOUD_v1_ERP_FIREFIGHTER_EMP_sel";
        var parameters = new
        {
            ORG_CODE = orgCode,
            LOC_CODE = locCode,
            DEPT_CODE = deptCode
        };


        var data = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        //var data = await multi.ReadAsync<EmployeeDirectoryResponse>();
        //var totalCount = await multi.ReadFirstAsync<int>();

        await conn.CloseAsync();

        return data;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> GetAllEmployeeFirstAidersAsync(
     int orgCode,
     int locCode,
     int deptCode
      )
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "CLOUD_v1_ERP_FIRSTAIDER_EMP_sel";
        var parameters = new
        {
            ORG_CODE = orgCode,
            LOC_CODE = locCode,
            DEPT_CODE = deptCode
        };


        var data = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        //var data = await multi.ReadAsync<EmployeeDirectoryResponse>();
        //var totalCount = await multi.ReadFirstAsync<int>();

        await conn.CloseAsync();

        return data;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> GetAllEmployeeEquipmentOperatorAsync(
     int orgCode,
     int locCode,
     int deptCode
      )
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "CLOUD_v1_ERP_EQUIPMENT_OPERATOR_EMP_sel";
        var parameters = new
        {
            ORG_CODE = orgCode,
            LOC_CODE = locCode,
            DEPT_CODE = deptCode
        };


        var data = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        //var data = await multi.ReadAsync<EmployeeDirectoryResponse>();
        //var totalCount = await multi.ReadFirstAsync<int>();

        await conn.CloseAsync();

        return data;
    }

    public async Task<IEnumerable<SelectOptionResponse>> GetAllOrganizationListAsync()
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_ORGANIZATION_all_opts";
        var results = await conn.QueryAsync<SelectOptionResponse>(
            storedProcedure,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }

    public async Task<IEnumerable<SelectOptionResponse>> GetAllLocationListAsync()
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_LOCATION_all_opts";
        var results = await conn.QueryAsync<SelectOptionResponse>(
            storedProcedure,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }
    public async Task<IEnumerable<SelectOptionResponse>> GetAllDepartmentListAsync()
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_DEPARTMENT_all_opts";
        var results = await conn.QueryAsync<SelectOptionResponse>(
            storedProcedure,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }

    public async Task<IEnumerable<SelectOptionResponse>> GetFilteredOrganizationListAsync()
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_ORGANIZATION_MAST_opts";
        var results = await conn.QueryAsync<SelectOptionResponse>(
            storedProcedure,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }

    public async Task<IEnumerable<SelectOptionResponse>> GetFilteredLocationListAsync(int orgCode)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_LOCATION_MAST_opts";
        var parameters = new
        {
            ORG_CODE = orgCode
        };
        var results = await conn.QueryAsync<SelectOptionResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }
    public async Task<IEnumerable<SelectOptionResponse>> GetFilteredDepartmentListAsync(int orgCode, int locCode)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_DEPARTMENT_MAST_opts";
        var parameters = new
        {
            ORG_CODE = orgCode,
            LOC_CODE = locCode
        };
        var results = await conn.QueryAsync<SelectOptionResponse>(

            storedProcedure,
              parameters,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }
    public async Task<byte[]?> GetProfilePicAsync(int EMP_CODE)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_EMP_PHOTO_sel";
        var parameters = new
        {
            EMP_CODE

        };
        var EMP_PHOTO = await conn.QueryFirstOrDefaultAsync<byte[]?>(
                 storedProcedure,
                 parameters,
                 commandType: CommandType.StoredProcedure);

        return EMP_PHOTO;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> AddCertifiedFirefighterAsync(int USER_CODE)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "dbo.CLOUD_v1_ERP_CERTIFIED_FIREFIGHTER_add";
        var parameters = new
        {
           USER_CODE
        };

        var user = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        await conn.CloseAsync();

        return user;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> RemoveCertifiedFirefighterAsync(int USER_CODE)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "dbo.CLOUD_v1_ERP_CERTIFIED_FIREFIGHTER_del";
        var parameters = new
        {
           USER_CODE
        };

        var user = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        await conn.CloseAsync();

        return user;
    }
    public async Task<IEnumerable<SelectOptionResponse>> GetUserFireFighterOptionsAsync()
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_CM_CERTIFIED_FIREFIGHTER_opts";
        var results = await conn.QueryAsync<SelectOptionResponse>(
            storedProcedure,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> AddCertifiedFirstAiderAsync(int USER_CODE)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "CLOUD_v1_ERP_CERTIFIED_FIRSTAIDER_add";
        var parameters = new
        {
            USER_CODE
        };

        var user = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        await conn.CloseAsync();

        return user;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> RemoveCertifiedFirstAiderAsync(int USER_CODE)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "dbo.CLOUD_v1_ERP_CERTIFIED_FIRSTAIDER_del";
        var parameters = new
        {
            USER_CODE
        };

        var user = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        await conn.CloseAsync();

        return user;
    }
    public async Task<IEnumerable<SelectOptionResponse>> GetUserFirstAiderOptionsAsync()
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_CM_CERTIFIED_FIRSTAIDER_opts";
        var results = await conn.QueryAsync<SelectOptionResponse>(
            storedProcedure,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> AddCertifiedEquipmentOperatorAsync(int USER_CODE, string EQUIPMENT)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);

        await conn.OpenAsync();

        const string storedProcedure = "CLOUD_v1_ERP_CERTIFIED_EQUIPMENT_OPERATOR_add";
        var parameters = new
        {
            USER_CODE,
            EQUIPMENT
        };

        var user = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);

        await conn.CloseAsync();

        return user;
    }
    public async Task<IEnumerable<EmployeeDirectoryResponse>> RemoveCertifiedEquipmentOperatorAsync(int USER_CODE)
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();

        const string storedProcedure = "dbo.CLOUD_v1_ERP_CERTIFIED_EQUIPMENT_OPERATOR_del";
        var parameters = new
        {
            USER_CODE
        };
        var user = await conn.QueryAsync<EmployeeDirectoryResponse>(
            storedProcedure,
            parameters,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();
        return user;
    }
    public async Task<IEnumerable<SelectOptionResponse>> GetUserEquipmentOperatorOptionsAsync()
    {
        await using var conn = new SqlConnection(_cp.ConnectionName);
        await conn.OpenAsync();
        const string storedProcedure = "CLOUD_v1_ERP_CM_CERTIFIED_EQUIPMENT_OPERATOR_opts";
        var results = await conn.QueryAsync<SelectOptionResponse>(
            storedProcedure,
            commandType: CommandType.StoredProcedure);
        await conn.CloseAsync();

        return results!;
    }
}