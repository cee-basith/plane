# Generated manually for role_assignees_enabled toggle

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("db", "0131_role_assignees"),
    ]

    operations = [
        migrations.AddField(
            model_name="project",
            name="role_assignees_enabled",
            field=models.BooleanField(default=False),
        ),
    ]