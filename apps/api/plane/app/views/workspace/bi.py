# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

import csv
import json
from io import StringIO

from django.db.models import Q
from django.http import HttpResponse
from rest_framework import status
from rest_framework.response import Response

from plane.app.permissions import ROLE, WorkspaceViewerPermission, allow_permission
from plane.app.serializers.workspace_bi import (
    WorkspaceCustomReportSerializer,
    WorkspaceScheduledReportSerializer,
)
from plane.app.utils.project_portfolio_health import merge_health_config
from plane.app.utils.workspace_bi import (
    DEFAULT_BI_WIDGETS,
    cross_project_analytics,
    parse_date_range,
    project_analytics,
    run_custom_report,
    team_analytics,
    workspace_dashboard,
)
from plane.app.views.base import BaseAPIView
from plane.app.views.workspace.user import _visible_issues_q
from plane.db.models import Workspace, WorkspaceCustomReport, WorkspaceScheduledReport, WorkspaceScheduledReportDelivery


class WorkspaceBiDashboardEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        ws = Workspace.objects.filter(slug=slug).first()
        if not ws:
            return Response(status=status.HTTP_404_NOT_FOUND)
        start, end = parse_date_range(request.query_params)
        layout = (ws.bi_dashboard_config or {}).get("widgets") or DEFAULT_BI_WIDGETS
        hc = merge_health_config(ws.portfolio_health_config)
        data = workspace_dashboard(
            slug,
            request.user,
            _visible_issues_q(request.user),
            hc,
            start,
            end,
            layout,
        )
        return Response(data)


class WorkspaceBiDashboardConfigEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def get(self, request, slug):
        ws = Workspace.objects.get(slug=slug)
        cfg = ws.bi_dashboard_config or {"widgets": DEFAULT_BI_WIDGETS}
        return Response(cfg)

    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def patch(self, request, slug):
        ws = Workspace.objects.get(slug=slug)
        cfg = {**(ws.bi_dashboard_config or {}), **request.data}
        ws.bi_dashboard_config = cfg
        ws.save(update_fields=["bi_dashboard_config", "updated_at"])
        return Response(cfg)


class WorkspaceBiProjectAnalyticsEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug, project_id):
        ws = Workspace.objects.filter(slug=slug).first()
        start, end = parse_date_range(request.query_params)
        hc = merge_health_config(ws.portfolio_health_config if ws else None)
        return Response(
            project_analytics(slug, project_id, _visible_issues_q(request.user), hc, start, end)
        )


class WorkspaceBiTeamAnalyticsEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        start, end = parse_date_range(request.query_params)
        return Response(team_analytics(slug, _visible_issues_q(request.user), start, end))


class WorkspaceBiCrossProjectEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        ws = Workspace.objects.filter(slug=slug).first()
        hc = merge_health_config(ws.portfolio_health_config if ws else None)
        return Response(cross_project_analytics(slug, _visible_issues_q(request.user), hc, request.query_params))


class WorkspaceCustomReportEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        qs = WorkspaceCustomReport.objects.filter(workspace__slug=slug).filter(
            Q(is_shared=True) | Q(created_by_id=request.user.id)
        )
        return Response(WorkspaceCustomReportSerializer(qs, many=True).data)

    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def post(self, request, slug):
        workspace = Workspace.objects.get(slug=slug)
        ser = WorkspaceCustomReportSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        ser.save(workspace=workspace, created_by=request.user)
        return Response(ser.data, status=status.HTTP_201_CREATED)


class WorkspaceCustomReportDetailEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def patch(self, request, slug, report_id):
        report = WorkspaceCustomReport.objects.filter(workspace__slug=slug, pk=report_id).first()
        if not report:
            return Response(status=status.HTTP_404_NOT_FOUND)
        ser = WorkspaceCustomReportSerializer(report, data=request.data, partial=True)
        ser.is_valid(raise_exception=True)
        ser.save(updated_by=request.user)
        return Response(ser.data)

    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def delete(self, request, slug, report_id):
        WorkspaceCustomReport.objects.filter(workspace__slug=slug, pk=report_id).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class WorkspaceCustomReportRunEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def post(self, request, slug, report_id):
        report = WorkspaceCustomReport.objects.filter(workspace__slug=slug, pk=report_id).first()
        if not report:
            return Response(status=status.HTTP_404_NOT_FOUND)
        fmt = request.data.get("format", "json")
        rows = run_custom_report(slug, _visible_issues_q(request.user), report.definition)
        if fmt == "json":
            return Response({"rows": rows})
        return _export_rows(rows, report.name, fmt)


class WorkspaceCustomReportAdHocRunEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def post(self, request, slug):
        definition = request.data.get("definition") or {}
        fmt = request.data.get("format", "json")
        rows = run_custom_report(slug, _visible_issues_q(request.user), definition)
        if fmt == "json":
            return Response({"rows": rows})
        return _export_rows(rows, "report", fmt)


class WorkspaceScheduledReportEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        items = WorkspaceScheduledReport.objects.filter(workspace__slug=slug)
        return Response(WorkspaceScheduledReportSerializer(items, many=True).data)

    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def post(self, request, slug):
        workspace = Workspace.objects.get(slug=slug)
        ser = WorkspaceScheduledReportSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        ser.save(workspace=workspace, created_by=request.user)
        return Response(ser.data, status=status.HTTP_201_CREATED)


class WorkspaceScheduledReportDetailEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def patch(self, request, slug, schedule_id):
        item = WorkspaceScheduledReport.objects.filter(workspace__slug=slug, pk=schedule_id).first()
        if not item:
            return Response(status=status.HTTP_404_NOT_FOUND)
        ser = WorkspaceScheduledReportSerializer(item, data=request.data, partial=True)
        ser.is_valid(raise_exception=True)
        ser.save(updated_by=request.user)
        return Response(ser.data)

    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def delete(self, request, slug, schedule_id):
        WorkspaceScheduledReport.objects.filter(workspace__slug=slug, pk=schedule_id).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class WorkspaceScheduledReportDeliveriesEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        deliveries = WorkspaceScheduledReportDelivery.objects.filter(
            scheduled_report__workspace__slug=slug
        ).select_related("scheduled_report")[:50]
        return Response(
            [
                {
                    "id": str(d.id),
                    "schedule_name": d.scheduled_report.name,
                    "status": d.status,
                    "message": d.message,
                    "recipient_count": d.recipient_count,
                    "created_at": d.created_at,
                }
                for d in deliveries
            ]
        )


def _export_rows(rows, name, fmt):
    flat = rows
    if isinstance(rows, dict) and "grouped" in rows:
        flat = []
        for group, items in rows["grouped"].items():
            for item in items:
                item = {**item, "_group": group}
                flat.append(item)
    if not flat:
        flat = [{"message": "no data"}]
    if not isinstance(flat, list):
        flat = [flat]

    if fmt == "pdf":
        body = json.dumps(flat, indent=2, default=str)
        resp = HttpResponse(body, content_type="application/pdf")
        resp["Content-Disposition"] = f'attachment; filename="{name}.pdf"'
        return resp

    buffer = StringIO()
    writer = csv.DictWriter(buffer, fieldnames=list(flat[0].keys()))
    writer.writeheader()
    for row in flat:
        writer.writerow(row)
    content_type = "text/csv"
    ext = "csv"
    if fmt == "excel":
        content_type = "application/vnd.ms-excel"
        ext = "xls"
    resp = HttpResponse(buffer.getvalue(), content_type=content_type)
    resp["Content-Disposition"] = f'attachment; filename="{name}.{ext}"'
    return resp