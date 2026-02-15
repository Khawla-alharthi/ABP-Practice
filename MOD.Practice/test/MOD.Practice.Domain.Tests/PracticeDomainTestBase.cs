using Volo.Abp.Modularity;

namespace MOD.Practice;

/* Inherit from this class for your domain layer tests. */
public abstract class PracticeDomainTestBase<TStartupModule> : PracticeTestBase<TStartupModule>
    where TStartupModule : IAbpModule
{

}
