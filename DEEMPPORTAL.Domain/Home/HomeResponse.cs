
namespace DEEMPPORTAL.Domain.Home;

public class HomeResponse
{
	public int? ORG_CODE { get; set; } 
	public DateTime DATE_TODAY { get; set; } 
    public int USER_CODE { get; set; }
    

    public string USER_NAME { get; set; } = string.Empty;
    public string EMP_NAME { get; set; } = string.Empty;
	public string EMP_POSITION { get; set; } = string.Empty;
	public string DEPT_NAME { get; set; } = string.Empty;
	public byte[] EMP_PHOTO { get; set; } = [];
	public string EMP_STATUS { get; set; } = string.Empty;
	public string EMAIL_ADDRESS { get; set; } = string.Empty;
	public string VAT_NO { get; set; } = string.Empty;
    public int? CAN_EDIT { get; set; }
	public bool? CAN_ADD_EQUIPMENT_OPERATOR {get; set;}
	public string? USER_ROLE { get; set; }
}
