using Volo.Abp.Modularity;

namespace MOD.Practice;

[DependsOn(
    typeof(PracticeDomainModule),
    typeof(PracticeTestBaseModule)
)]
public class PracticeDomainTestModule : AbpModule
{

}
