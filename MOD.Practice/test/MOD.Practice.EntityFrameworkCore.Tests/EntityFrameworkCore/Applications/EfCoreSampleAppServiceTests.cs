using MOD.Practice.Samples;
using Xunit;

namespace MOD.Practice.EntityFrameworkCore.Applications;

[Collection(PracticeTestConsts.CollectionDefinitionName)]
public class EfCoreSampleAppServiceTests : SampleAppServiceTests<PracticeEntityFrameworkCoreTestModule>
{

}
