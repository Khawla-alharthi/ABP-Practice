using Volo.Abp.Modularity;

namespace MOD.Practice;

public abstract class PracticeApplicationTestBase<TStartupModule> : PracticeTestBase<TStartupModule>
    where TStartupModule : IAbpModule
{

}
