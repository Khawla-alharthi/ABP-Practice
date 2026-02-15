using Xunit;

namespace MOD.Practice.EntityFrameworkCore;

[CollectionDefinition(PracticeTestConsts.CollectionDefinitionName)]
public class PracticeEntityFrameworkCoreCollection : ICollectionFixture<PracticeEntityFrameworkCoreFixture>
{

}
