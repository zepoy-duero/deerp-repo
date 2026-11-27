namespace DEEMPPORTAL.Application.Shared;

public interface IFetchOnlyOneRepository
{
    Task<string> GetManagerEmailByLeaveApplicationCode(int leaveApplicationCode);
    Task<string> GetManagerEmailByUserCode(int userCode);
    Task<string> GetUserEmailByUserCode(int userCode);
    Task<string> GetManagerEmailByUserCode();
    Task<string> GetUserEmailByUserCode();
    Task<string> GetEmployeeFullNameAsync(int userCode);
    Task<string> GetHrEmailByUserCode(int userCode);
    Task<string> GetTotalAccumulatedDays(string? startDate);
    Task<byte[]> GetLeaveApplicationAttachment(int leaveApplicationCode);

    Task<string> GetManagementAuthorizedUserEmailIdAsync(int userCode);
    Task<string> GetCarbonCopyEmailRecipientsByUserCode(int userCode);
    Task<string> GetUserSatisfactionEmailRecipient();
    Task<int> GetUserSatisfactionLatestId();
    
    Task<bool> IsUserManager(int userCode);
    //Task<string> GetManagerEmailByDeptCode(int deptCode);
}
