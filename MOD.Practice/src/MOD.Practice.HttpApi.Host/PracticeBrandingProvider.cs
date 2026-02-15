using Microsoft.Extensions.Localization;
using MOD.Practice.Localization;
using Volo.Abp.DependencyInjection;
using Volo.Abp.Ui.Branding;

namespace MOD.Practice;

[Dependency(ReplaceServices = true)]
public class PracticeBrandingProvider : DefaultBrandingProvider
{
    private IStringLocalizer<PracticeResource> _localizer;

    public PracticeBrandingProvider(IStringLocalizer<PracticeResource> localizer)
    {
        _localizer = localizer;
    }

    public override string AppName => _localizer["AppName"];
}
