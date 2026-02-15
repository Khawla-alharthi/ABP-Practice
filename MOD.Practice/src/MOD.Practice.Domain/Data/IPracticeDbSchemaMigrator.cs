using System.Threading.Tasks;

namespace MOD.Practice.Data;

public interface IPracticeDbSchemaMigrator
{
    Task MigrateAsync();
}
