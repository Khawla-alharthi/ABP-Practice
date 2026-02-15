./build-image.ps1 -ProjectPath "../../src/MOD.Practice.DbMigrator/MOD.Practice.DbMigrator.csproj" -ImageName practice/dbmigrator
./build-image.ps1 -ProjectPath "../../src/MOD.Practice.HttpApi.Host/MOD.Practice.HttpApi.Host.csproj" -ImageName practice/httpapihost
./build-image.ps1 -ProjectPath "../../angular" -ImageName practice/angular -ProjectType "angular"
