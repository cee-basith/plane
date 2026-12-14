/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useMemo, useState } from "react";
import { observer } from "mobx-react";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { EUserPermissions, EUserPermissionsLevel } from "@plane/constants";
import { Button } from "@makeplane/propel/components/button";
import { Input } from "@makeplane/propel/components/input";
import { InputField } from "@makeplane/propel/components/input-field";
import { ContentWrapper } from "@plane/blocks/layout";
import { setPromiseToast } from "@plane/blocks/toast";
import { useTranslation } from "@plane/i18n";
import { useProject } from "@/hooks/store/use-project";
import { useUserPermissions } from "@/hooks/store/user";
import { WorkspaceInsightsService } from "@/services/workspace/workspace-insights.service";

const service = new WorkspaceInsightsService();

type TTab = "dashboard" | "projects" | "teams" | "cross" | "reports";

export const WorkspaceInsightsRoot = observer(function WorkspaceInsightsRoot() {
  const { workspaceSlug } = useParams();
  const slug = workspaceSlug?.toString() ?? "";
  const { t } = useTranslation();
  const { joinedProjectIds, getProjectById } = useProject();
  const { allowPermissions } = useUserPermissions();
  const isAdmin = allowPermissions([EUserPermissions.ADMIN], EUserPermissionsLevel.WORKSPACE, slug);

  const [tab, setTab] = useState<TTab>("dashboard");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [projectId, setProjectId] = useState("");
  const [reportName, setReportName] = useState("");
  const [entity, setEntity] = useState("issues");
  const [groupBy, setGroupBy] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [scheduleName, setScheduleName] = useState("");

  const rangeParams = useMemo(
    () => ({
      start_date: startDate || undefined,
      end_date: endDate || undefined,
    }),
    [endDate, startDate]
  );

  const { data: dashboard } = useSWR(
    slug && tab === "dashboard" ? `INSIGHTS_DASH_${slug}_${JSON.stringify(rangeParams)}` : null,
    () => service.dashboard(slug, rangeParams)
  );
  const { data: projectStats } = useSWR(
    slug && tab === "projects" && projectId ? `INSIGHTS_PROJ_${projectId}_${JSON.stringify(rangeParams)}` : null,
    () => service.projectAnalytics(slug, projectId, rangeParams)
  );
  const { data: team } = useSWR(
    slug && tab === "teams" ? `INSIGHTS_TEAM_${slug}_${JSON.stringify(rangeParams)}` : null,
    () => service.team(slug, rangeParams)
  );
  const { data: cross } = useSWR(
    slug && tab === "cross" ? `INSIGHTS_CROSS_${slug}_${filterCategory}` : null,
    () =>
      service.crossProject(slug, {
        category: filterCategory || undefined,
      })
  );
  const { data: reports, mutate: mutateReports } = useSWR(
    slug && tab === "reports" ? `INSIGHTS_REPORTS_${slug}` : null,
    () => service.listReports(slug)
  );
  const { data: schedules, mutate: mutateSchedules } = useSWR(
    slug && tab === "reports" && isAdmin ? `INSIGHTS_SCHED_${slug}` : null,
    () => service.listSchedules(slug)
  );
  const { data: deliveries } = useSWR(
    slug && tab === "reports" ? `INSIGHTS_DEL_${slug}` : null,
    () => service.deliveryHistory(slug)
  );

  const tabs: { key: TTab; label: string }[] = [
    { key: "dashboard", label: t("workspace_insights.tabs.dashboard") },
    { key: "projects", label: t("workspace_insights.tabs.projects") },
    { key: "teams", label: t("workspace_insights.tabs.teams") },
    { key: "cross", label: t("workspace_insights.tabs.cross_project") },
    { key: "reports", label: t("workspace_insights.tabs.reports") },
  ];

  const downloadExport = (reportId: string, format: "csv" | "excel" | "pdf") => {
    setPromiseToast(
      service.exportReport(slug, reportId, format).then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `report.${format === "excel" ? "xls" : format}`;
        a.click();
        URL.revokeObjectURL(url);
      }),
      {
        loading: t("workspace_insights.reports.exporting"),
        success: { title: t("toast.success"), message: () => t("workspace_insights.reports.export_done") },
        error: { title: t("toast.error"), message: () => t("workspace_insights.reports.export_error") },
      }
    );
  };

  return (
    <ContentWrapper className="flex h-full w-full flex-col gap-4 overflow-auto p-6">
      <div className="flex flex-wrap items-end gap-3">
        <InputField label={t("workspace_insights.filters.start")}>
          <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </InputField>
        <InputField label={t("workspace_insights.filters.end")}>
          <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </InputField>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-subtle pb-2">
        {tabs.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`text-body-xs-medium px-2 py-1 ${tab === item.key ? "text-accent-primary border-b-2 border-accent-primary" : "text-tertiary"}`}
            onClick={() => setTab(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "dashboard" && dashboard && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard title={t("workspace_insights.dashboard.completed")} value={dashboard.widgets.completed_vs_pending.completed} />
          <StatCard title={t("workspace_insights.dashboard.pending")} value={dashboard.widgets.completed_vs_pending.pending} />
          <StatCard title={t("workspace_insights.dashboard.overdue")} value={dashboard.widgets.overdue_tasks} />
          <div className="rounded border border-subtle p-4 md:col-span-2">
            <h3 className="text-body-sm-semibold">{t("workspace_insights.dashboard.delivery_trend")}</h3>
            <ul className="mt-2 max-h-40 overflow-auto text-body-xs text-tertiary">
              {dashboard.widgets.delivery_trend.map((p) => (
                <li key={p.date}>
                  {p.date}: {p.completed}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-subtle p-4">
            <h3 className="text-body-sm-semibold">{t("workspace_insights.dashboard.health")}</h3>
            <ul className="mt-2 text-body-xs">
              {Object.entries(dashboard.widgets.project_health_overview).map(([k, v]) => (
                <li key={k}>
                  {k}: {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-subtle p-4 md:col-span-3">
            <h3 className="text-body-sm-semibold">{t("workspace_insights.dashboard.activity")}</h3>
            <ul className="mt-2 space-y-1 text-body-xs text-tertiary">
              {dashboard.widgets.recent_activity.map((a) => (
                <li key={a.id}>
                  {a.project} · {a.actor} · {a.verb} · {new Date(a.created_at).toLocaleString()}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === "projects" && (
        <div className="space-y-4">
          <select
            className="rounded border border-subtle bg-layer-1 px-2 py-1.5 text-body-xs"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
          >
            <option value="">{t("workspace_insights.projects.select")}</option>
            {joinedProjectIds?.map((id) => {
              const p = getProjectById(id);
              return p ? (
                <option key={id} value={id}>
                  {p.identifier} — {p.name}
                </option>
              ) : null;
            })}
          </select>
          {projectStats && (
            <div className="grid gap-3 md:grid-cols-3">
              <StatCard title={t("workspace_insights.projects.completion")} value={`${projectStats.completion_pct}%`} />
              <StatCard title={t("workspace_insights.projects.open")} value={projectStats.open} />
              <StatCard title={t("workspace_insights.projects.overdue")} value={projectStats.overdue} />
              <StatCard title={t("workspace_insights.projects.blocked")} value={projectStats.blocked_relations} />
              <div className="rounded border border-subtle p-3 md:col-span-2">
                <h3 className="text-body-sm-semibold">{t("workspace_insights.projects.milestones")}</h3>
                <ul className="mt-2 text-body-xs">
                  {projectStats.milestones.map((m) => (
                    <li key={m.id}>
                      {m.name} — {m.completion_pct}%
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "teams" && team && (
        <table className="w-full text-left text-body-xs">
          <thead>
            <tr className="text-tertiary">
              <th className="p-2">{t("workspace_insights.teams.user")}</th>
              <th className="p-2">{t("workspace_insights.teams.assigned")}</th>
              <th className="p-2">{t("workspace_insights.teams.completed")}</th>
              <th className="p-2">{t("workspace_insights.teams.pending")}</th>
              <th className="p-2">{t("workspace_insights.teams.overdue")}</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(team.by_user).map(([email, row]) => (
              <tr key={email} className="border-t border-subtle">
                <td className="p-2">{email}</td>
                <td className="p-2">{row.assigned}</td>
                <td className="p-2">{row.completed}</td>
                <td className="p-2">{row.pending}</td>
                <td className="p-2">{row.overdue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "cross" && cross && (
        <div className="space-y-3">
          <Input
            placeholder={t("workspace_insights.cross.category_filter")}
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          />
          <table className="w-full text-left text-body-xs">
            <thead>
              <tr className="text-tertiary">
                <th className="p-2">{t("workspace_insights.cross.project")}</th>
                <th className="p-2">{t("workspace_insights.cross.health")}</th>
                <th className="p-2">{t("workspace_insights.cross.overdue")}</th>
                <th className="p-2">{t("workspace_insights.cross.blocked")}</th>
                <th className="p-2">{t("workspace_insights.cross.completion")}</th>
              </tr>
            </thead>
            <tbody>
              {cross.projects.map((p) => (
                <tr key={p.id} className="border-t border-subtle">
                  <td className="p-2">{p.identifier}</td>
                  <td className="p-2">{p.health}</td>
                  <td className="p-2">{p.overdue_issues}</td>
                  <td className="p-2">{p.blocked_issues}</td>
                  <td className="p-2">{p.completion_rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "reports" && (
        <div className="space-y-6 text-body-xs">
          <div className="rounded border border-subtle p-4">
            <h3 className="text-body-sm-semibold">{t("workspace_insights.reports.builder")}</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              <Input value={reportName} onChange={(e) => setReportName(e.target.value)} placeholder={t("workspace_insights.reports.name")} />
              <select value={entity} onChange={(e) => setEntity(e.target.value)} className="rounded border border-subtle px-2 py-1">
                <option value="issues">{t("workspace_insights.reports.entity_issues")}</option>
                <option value="projects">{t("workspace_insights.reports.entity_projects")}</option>
              </select>
              <Input value={groupBy} onChange={(e) => setGroupBy(e.target.value)} placeholder={t("workspace_insights.reports.group_by")} />
              <Button
                variant="primary"
                size="sm"
                stretch="auto"
                label={t("workspace_insights.reports.save")}
                onClick={() => {
                  if (!reportName) return;
                  setPromiseToast(
                    service
                      .saveReport(slug, {
                        name: reportName,
                        definition: { entity, group_by: groupBy || null, filters: {}, order_by: "-updated_at" },
                        is_shared: false,
                      })
                      .then(() => {
                        mutateReports();
                        setReportName("");
                      }),
                    {
                      loading: t("common.loading"),
                      success: { title: t("toast.success"), message: () => t("workspace_insights.reports.saved") },
                      error: { title: t("toast.error"), message: () => t("workspace_insights.reports.export_error") },
                    }
                  );
                }}
              />
            </div>
          </div>
          <ul className="space-y-2">
            {(reports ?? []).map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-subtle p-2">
                <span>{r.name}</span>
                <div className="flex gap-2">
                  {/* i18n-ignore: format name */}
                  <Button variant="secondary" size="sm" stretch="auto" label="CSV" onClick={() => downloadExport(r.id, "csv")} />
                  {/* i18n-ignore: format name */}
                  <Button variant="secondary" size="sm" stretch="auto" label="Excel" onClick={() => downloadExport(r.id, "excel")} />
                  {/* i18n-ignore: format name */}
                  <Button variant="secondary" size="sm" stretch="auto" label="PDF" onClick={() => downloadExport(r.id, "pdf")} />
                </div>
              </li>
            ))}
          </ul>
          {isAdmin && (
            <div className="rounded border border-subtle p-4">
              <h3 className="text-body-sm-semibold">{t("workspace_insights.scheduled.title")}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                <Input value={scheduleName} onChange={(e) => setScheduleName(e.target.value)} placeholder={t("workspace_insights.scheduled.name")} />
                <Button
                  variant="secondary"
                  size="sm"
                  stretch="auto"
                  label={t("workspace_insights.scheduled.add_weekly")}
                  onClick={() => {
                    const firstReport = reports?.[0];
                    if (!scheduleName || !firstReport) return;
                    service
                      .saveSchedule(slug, {
                        name: scheduleName,
                        report: firstReport.id,
                        schedule: "weekly",
                        day_of_week: 0,
                        hour_utc: 8,
                        recipient_ids: [],
                        report_format: "csv",
                        enabled: true,
                      })
                      .then(() => {
                        mutateSchedules();
                        setScheduleName("");
                      });
                  }}
                />
              </div>
              <ul className="mt-3 text-tertiary">
                {(schedules ?? []).map((s) => (
                  <li key={s.id}>
                    {s.name} — {s.schedule} {s.enabled ? "" : `(${t("workspace_insights.scheduled.disabled")})`}
                  </li>
                ))}
              </ul>
              <h4 className="mt-4 font-medium">{t("workspace_insights.scheduled.history")}</h4>
              <ul className="text-tertiary">
                {(deliveries ?? []).slice(0, 10).map((d: { id: string; schedule_name: string; status: string; created_at: string }) => (
                  <li key={d.id}>
                    {d.schedule_name} — {d.status} — {new Date(d.created_at).toLocaleString()}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </ContentWrapper>
  );
});

function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="rounded border border-subtle p-4">
      <div className="text-caption text-tertiary">{title}</div>
      <div className="text-body-md-semibold text-primary">{value}</div>
    </div>
  );
}