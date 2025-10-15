using Microsoft.EntityFrameworkCore.Migrations;

namespace PremiumTeshIdentity.Admin.EntityFramework.PostgreSQL.Migrations.Identity
{
    public partial class AddApplicationName : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ApplicationName",
                table: "Roles",
                nullable: true);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ApplicationName",
                table: "Roles");
        }
    }
}
