using MOD.Practice.Samples;
using Xunit;

namespace MOD.Practice.EntityFrameworkCore.Domains;

[Collection(PracticeTestConsts.CollectionDefinitionName)]
public class EfCoreSampleDomainTests : SampleDomainTests<PracticeEntityFrameworkCoreTestModule>
{

}
