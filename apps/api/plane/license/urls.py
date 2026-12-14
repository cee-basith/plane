# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.urls import path

from plane.license.api.views import (
    EmailCredentialCheckEndpoint,
    InstanceAdminEndpoint,
    InstanceAdminSignInEndpoint,
    InstanceAdminSignUpEndpoint,
    InstanceConfigurationEndpoint,
    DisableEmailFeatureEndpoint,
    InstanceEndpoint,
    SignUpScreenVisitedEndpoint,
    InstanceAdminUserMeEndpoint,
    InstanceAdminSignOutEndpoint,
    InstanceAdminUserSessionEndpoint,
    InstanceWorkSpaceAvailabilityCheckEndpoint,
    InstanceWorkSpaceEndpoint,
    PlatformActivityEndpoint,
    PlatformDashboardEndpoint,
    PlatformProjectListEndpoint,
    PlatformUserActivateEndpoint,
    PlatformUserAddWorkspaceEndpoint,
    PlatformUserDetailEndpoint,
    PlatformUserListEndpoint,
    PlatformUserMembershipEndpoint,
    PlatformWorkspaceActivateEndpoint,
    PlatformWorkspaceDetailEndpoint,
    PlatformWorkspaceListEndpoint,
    PlatformWorkspaceSuspendEndpoint,
)

urlpatterns = [
    path("", InstanceEndpoint.as_view(), name="instance"),
    path("admins/", InstanceAdminEndpoint.as_view(), name="instance-admins"),
    path("admins/me/", InstanceAdminUserMeEndpoint.as_view(), name="instance-admins"),
    path(
        "admins/session/",
        InstanceAdminUserSessionEndpoint.as_view(),
        name="instance-admin-session",
    ),
    path(
        "admins/sign-out/",
        InstanceAdminSignOutEndpoint.as_view(),
        name="instance-admins",
    ),
    path("admins/<uuid:pk>/", InstanceAdminEndpoint.as_view(), name="instance-admins"),
    path(
        "configurations/",
        InstanceConfigurationEndpoint.as_view(),
        name="instance-configuration",
    ),
    path(
        "configurations/disable-email-feature/",
        DisableEmailFeatureEndpoint.as_view(),
        name="disable-email-configuration",
    ),
    path(
        "admins/sign-in/",
        InstanceAdminSignInEndpoint.as_view(),
        name="instance-admin-sign-in",
    ),
    path(
        "admins/sign-up/",
        InstanceAdminSignUpEndpoint.as_view(),
        name="instance-admin-sign-in",
    ),
    path(
        "admins/sign-up-screen-visited/",
        SignUpScreenVisitedEndpoint.as_view(),
        name="instance-sign-up",
    ),
    path(
        "email-credentials-check/",
        EmailCredentialCheckEndpoint.as_view(),
        name="email-credential-check",
    ),
    path(
        "workspace-slug-check/",
        InstanceWorkSpaceAvailabilityCheckEndpoint.as_view(),
        name="instance-workspace-availability",
    ),
    path("workspaces/", InstanceWorkSpaceEndpoint.as_view(), name="instance-workspace"),
    path("platform/dashboard/", PlatformDashboardEndpoint.as_view(), name="platform-dashboard"),
    path("platform/workspaces/", PlatformWorkspaceListEndpoint.as_view(), name="platform-workspaces"),
    path(
        "platform/workspaces/<uuid:workspace_id>/",
        PlatformWorkspaceDetailEndpoint.as_view(),
        name="platform-workspace-detail",
    ),
    path(
        "platform/workspaces/<uuid:workspace_id>/suspend/",
        PlatformWorkspaceSuspendEndpoint.as_view(),
        name="platform-workspace-suspend",
    ),
    path(
        "platform/workspaces/<uuid:workspace_id>/activate/",
        PlatformWorkspaceActivateEndpoint.as_view(),
        name="platform-workspace-activate",
    ),
    path("platform/users/", PlatformUserListEndpoint.as_view(), name="platform-users"),
    path("platform/users/<uuid:user_id>/", PlatformUserDetailEndpoint.as_view(), name="platform-user-detail"),
    path(
        "platform/users/<uuid:user_id>/workspaces/",
        PlatformUserAddWorkspaceEndpoint.as_view(),
        name="platform-user-add-workspace",
    ),
    path(
        "platform/users/<uuid:user_id>/workspaces/<uuid:workspace_id>/",
        PlatformUserMembershipEndpoint.as_view(),
        name="platform-user-membership",
    ),
    path(
        "platform/users/<uuid:user_id>/status/",
        PlatformUserActivateEndpoint.as_view(),
        name="platform-user-status",
    ),
    path("platform/projects/", PlatformProjectListEndpoint.as_view(), name="platform-projects"),
    path("platform/activity/", PlatformActivityEndpoint.as_view(), name="platform-activity"),
]
