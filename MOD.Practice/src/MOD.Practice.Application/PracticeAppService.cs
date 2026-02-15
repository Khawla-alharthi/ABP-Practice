using MOD.Practice.Localization;
using Volo.Abp.Application.Services;

namespace MOD.Practice;

/* Inherit your application services from this class.
 */
public abstract class PracticeAppService : ApplicationService
{
    protected PracticeAppService()
    {
        LocalizationResource = typeof(PracticeResource);
    }
}
