using MOD.Practice.EntityFrameworkCore;
using Volo.Abp.Autofac;
using Volo.Abp.Modularity;

namespace MOD.Practice.DbMigrator;

[DependsOn(
    typeof(AbpAutofacModule),
    typeof(PracticeEntityFrameworkCoreModule),
    typeof(PracticeApplicationContractsModule)
)]
public class PracticeDbMigratorModule : AbpModule
{
}
