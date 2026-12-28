using Microsoft.EntityFrameworkCore;

namespace SoftServices.Api.Data;

/// <summary>
/// EnsureCreated only builds a fresh database, so columns added later are created here for
/// databases that already exist. Every step checks first, so it is safe to run on every start.
/// </summary>
public static class SchemaUpgrade
{
    public static async Task RunAsync(AppDbContext db)
    {
        if (db.Database.IsSqlite())
        {
            var exists = await db.Database
                .SqlQueryRaw<int>("SELECT COUNT(*) AS \"Value\" FROM pragma_table_info('Users') WHERE name = 'SuspendedAt'")
                .SingleAsync();
            if (exists == 0) await db.Database.ExecuteSqlRawAsync("ALTER TABLE \"Users\" ADD COLUMN \"SuspendedAt\" TEXT NULL");
        }
        else if (db.Database.IsSqlServer())
        {
            await db.Database.ExecuteSqlRawAsync(
                "IF COL_LENGTH('Users', 'SuspendedAt') IS NULL ALTER TABLE [Users] ADD [SuspendedAt] datetime2 NULL");
        }
    }
}
