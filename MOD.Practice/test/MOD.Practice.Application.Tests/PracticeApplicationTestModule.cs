using Volo.Abp.Modularity;

namespace MOD.Practice;

[DependsOn(
    typeof(PracticeApplicationModule),
    typeof(PracticeDomainTestModule)
)]
public class PracticeApplicationTestModule : AbpModule
{

}
