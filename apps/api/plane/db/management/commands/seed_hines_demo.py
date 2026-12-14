# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

import random

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from plane.db.models import (
    DEFAULT_STATES,
    Project,
    ProjectMember,
    State,
    User,
    Workspace,
    WorkspaceMember,
)


class Command(BaseCommand):
    help = "Seed u1–uN users and p1–pN projects in the hines workspace (email + password auth)."

    def add_arguments(self, parser):
        parser.add_argument("--workspace", default="hines", type=str)
        parser.add_argument("--users", default=20, type=int)
        parser.add_argument("--projects", default=50, type=int)
        parser.add_argument("--password", default="HinesLocal1!", type=str)
        parser.add_argument("--domain", default="hines.local", type=str)

    def handle(self, *args, **options):
        slug = options["workspace"]
        user_count = options["users"]
        project_count = options["projects"]
        password = options["password"]
        domain = options["domain"]

        workspace = Workspace.objects.defer("bi_dashboard_config").filter(slug=slug).first()
        if not workspace:
            raise CommandError(f"Workspace '{slug}' not found")

        with transaction.atomic():
            users = []
            for i in range(1, user_count + 1):
                email = f"u{i}@{domain}"
                user, created = User.objects.get_or_create(
                    email=email,
                    defaults={
                        "username": email,
                        "display_name": f"U{i}",
                        "first_name": "U",
                        "last_name": str(i),
                    },
                )
                user.username = email
                user.display_name = f"U{i}"
                user.is_active = True
                user.is_email_verified = True
                user.is_password_autoset = False
                user.set_password(password)
                user.save()
                if hasattr(user, "profile"):
                    user.profile.is_onboarded = True
                    user.profile.onboarding_step = {
                        "profile_complete": True,
                        "workspace_create": True,
                        "workspace_invite": True,
                        "workspace_join": True,
                    }
                    user.profile.save()

                WorkspaceMember.objects.update_or_create(
                    workspace=workspace,
                    member=user,
                    defaults={"role": 15, "is_active": True},
                )
                users.append(user)
                self.stdout.write(
                    self.style.SUCCESS(f"{'Created' if created else 'Updated'} user {email}")
                )

            owner = workspace.owner
            for i in range(1, project_count + 1):
                ident = f"P{i}"
                name = f"p{i}"
                if Project.objects.filter(workspace=workspace, identifier=ident, deleted_at__isnull=True).exists():
                    self.stdout.write(self.style.WARNING(f"Project {ident} already exists, skip"))
                    continue

                lead = random.choice(users) if users else owner
                project = Project.objects.create(
                    name=name,
                    identifier=ident,
                    workspace=workspace,
                    network=2,
                    created_by=owner,
                    project_lead=lead,
                    lifecycle_status="active",
                    portfolio_category="Internal Projects",
                )
                State.objects.bulk_create(
                    [
                        State(
                            name=state["name"],
                            color=state["color"],
                            project=project,
                            sequence=state["sequence"],
                            workspace=workspace,
                            group=state["group"],
                            default=state.get("default", False),
                            created_by=owner,
                        )
                        for state in DEFAULT_STATES
                    ]
                )

                member_ids = {owner.id}
                member_ids.update(u.id for u in users)
                for member in User.objects.filter(id__in=member_ids):
                    role = 20 if member.id == owner.id else 15
                    if member.id == lead.id:
                        role = 20
                    ProjectMember.objects.get_or_create(
                        project=project,
                        member=member,
                        workspace=workspace,
                        defaults={"role": role, "is_active": True, "created_by": owner},
                    )

                self.stdout.write(self.style.SUCCESS(f"Created project {name} ({ident}), lead {lead.email}"))

        self.stdout.write(
            self.style.SUCCESS(
                f"\nLogin: u1@{domain} … u{user_count}@{domain}  |  password: {password}\n"
                f"Workspace: /{slug}/  |  projects: p1 … p{project_count} (identifiers P1 … P{project_count})"
            )
        )