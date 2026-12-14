/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useCallback, useMemo, useState } from "react";
import { observer } from "mobx-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { EUserPermissions, EUserPermissionsLevel, ISSUE_PRIORITIES } from "@plane/constants";
import { Button } from "@makeplane/propel/components/button";
import { Input } from "@makeplane/propel/components/input";
import { InputField } from "@makeplane/propel/components/input-field";
import { ContentWrapper } from "@plane/blocks/layout";
import { ConfirmDialog } from "@plane/blocks/dialog";
import { setPromiseToast } from "@plane/blocks/toast";
import { useTranslation } from "@plane/i18n";
import type { IWorkspaceTaskRow } from "@plane/types";
import { MemberSelect } from "@/components/dropdowns/member/member-select";
import { useMember } from "@/hooks/store/use-member";
import { useProject } from "@/hooks/store/use-project";
import { useUserPermissions } from "@/hooks/store/user";
import { WorkspaceTasksService } from "@/services/workspace/workspace-tasks.service";

const service = new WorkspaceTasksService();

type TTab = "tasks" | "automation" | "dependencies" | "milestones" | "reports";

export const WorkspaceTasksRoot = observer(function WorkspaceTasksRoot() {
  const { workspaceSlug } = useParams();
  const slug = workspaceSlug?.toString() ?? "";
  const { t } = useTranslation();
  const { allowPermissions } = useUserPermissions();
  const { workspaceMemberIds } = useMember();
  const { joinedProjectIds, getProjectById } = useProject();

  const [tab, setTab] = useState<TTab>("tasks");
  const [search, setSearch] = useState("");
  const [project, setProject] = useState("");
  const [priority, setPriority] = useState("");
  const [assignee, setAssignee] = useState("");
  const [orderBy, setOrderBy] = useState("-updated_at");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmArchive, setConfirmArchive] = useState(false);
  const [bulkPriority, setBulkPriority] = useState("");
  const [bulkAssignees, setBulkAssignees] = useState<string[]>([]);
  const [newRuleName, setNewRuleName] = useState("");
  const [newRuleTrigger, setNewRuleTrigger] = useState("overdue");

  const canEdit = allowPermissions([EUserPermissions.ADMIN, EUserPermissions.MEMBER], EUserPermissionsLevel.WORKSPACE, slug);
  const isAdmin = allowPermissions([EUserPermissions.ADMIN], EUserPermissionsLevel.WORKSPACE, slug);

  const queryParams = useMemo(
    () => ({
      search: search || undefined,
      project: project || undefined,
      priority: priority || undefined,
      assignees: assignee || undefined,
      order_by: orderBy,
    }),
    [assignee, orderBy, priority, project, search]
  );

  const taskKey = slug && tab === "tasks" ? `WS_TASKS_${slug}_${JSON.stringify(queryParams)}` : null;
  const { data: tasksData, mutate: mutateTasks, isLoading } = useSWR(taskKey, () => service.listTasks(slug, queryParams));
  const { data: auditData } = useSWR(slug ? `WS_TASK_AUDIT_${slug}` : null, () => service.bulkAudit(slug));
  const { data: depsData } = useSWR(slug && tab === "dependencies" ? `WS_DEPS_${slug}` : null, () =>
    service.dependencies(slug)
  );
  const { data: milestones } = useSWR(
    slug && tab === "milestones" ? `WS_MS_${slug}` : null,
    () => service.milestones(slug)
  );
  const { data: rules, mutate: mutateRules } = useSWR(slug && tab === "automation" ? `WS_RULES_${slug}` : null, () =>
    service.automationRules(slug)
  );
  const { data: runs } = useSWR(slug && tab === "automation" ? `WS_RUNS_${slug}` : null, () =>
    service.automationRuns(slug)
  );
  const { data: report } = useSWR(slug && tab === "reports" ? `WS_REPORT_${slug}` : null, () => service.report(slug));
  const { data: escCfg, mutate: mutateEsc } = useSWR(
    slug && tab === "reports" && isAdmin ? `WS_ESC_${slug}` : null,
    () => service.escalationConfig(slug)
  );

  const rows: IWorkspaceTaskRow[] = tasksData?.results ?? [];

  const allSelected = rows.length > 0 && rows.every((r) => selected.has(r.id));
  const toggleAll = () => {
    if (allSelected) setSelected(new Set());
    else setSelected(new Set(rows.map((r) => r.id)));
  };

  const runBulk = useCallback(
    (properties: Record<string, unknown>, action = "update_properties", confirm = false) =>
      service.bulk(slug, { issue_ids: [...selected], action, properties, confirm }).then(() => {
        mutateTasks();
        setSelected(new Set());
      }),
    [mutateTasks, selected, slug]
  );

  const bulkToast = (properties: Record<string, unknown>, action?: string, confirm = false) => {
    setPromiseToast(runBulk(properties, action, confirm), {
      loading: t("workspace_tasks.bulk.loading"),
      success: { title: t("toast.success"), message: () => t("workspace_tasks.bulk.success") },
      error: { title: t("toast.error"), message: () => t("workspace_tasks.bulk.error") },
    });
  };

  const exportCsv = () => {
    setPromiseToast(
      service.bulkExport(slug, [...selected]).then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "workspace-tasks.csv";
        a.click();
        URL.revokeObjectURL(url);
      }),
      {
        loading: t("workspace_tasks.bulk.loading"),
        success: { title: t("toast.success"), message: () => t("workspace_tasks.bulk.export_success") },
        error: { title: t("toast.error"), message: () => t("workspace_tasks.bulk.error") },
      }
    );
  };

  const tabs: { key: TTab; label: string }[] = [
    { key: "tasks", label: t("workspace_tasks.tabs.tasks") },
    { key: "automation", label: t("workspace_tasks.tabs.automation") },
    { key: "dependencies", label: t("workspace_tasks.tabs.dependencies") },
    { key: "milestones", label: t("workspace_tasks.tabs.milestones") },
    { key: "reports", label: t("workspace_tasks.tabs.reports") },
  ];

  return (
    <ContentWrapper className="flex h-full w-full flex-col gap-4 overflow-auto p-6">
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

      {tab === "tasks" && (
        <>
          <div className="flex flex-wrap items-end gap-3">
            <InputField label={t("workspace_tasks.filters.search")}>
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("workspace_tasks.search_placeholder")} />
            </InputField>
            <InputField label={t("workspace_tasks.filters.project")}>
              <select className="rounded border border-subtle bg-layer-1 px-2 py-1.5 text-body-xs" value={project} onChange={(e) => setProject(e.target.value)}>
                <option value="">{t("workspace_tasks.filters.all")}</option>
                {joinedProjectIds?.map((id) => {
                  const p = getProjectById(id);
                  return p ? (
                    <option key={id} value={id}>
                      {p.identifier}
                    </option>
                  ) : null;
                })}
              </select>
            </InputField>
            <InputField label={t("workspace_tasks.filters.priority")}>
              <select className="rounded border border-subtle bg-layer-1 px-2 py-1.5 text-body-xs" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="">{t("workspace_tasks.filters.all")}</option>
                {ISSUE_PRIORITIES.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.title}
                  </option>
                ))}
              </select>
            </InputField>
            <InputField label={t("workspace_tasks.filters.assignee")}>
              <MemberSelect
                variant="select-md"
                value={assignee}
                onChange={(v) => setAssignee(v ?? "")}
                placeholder={t("workspace_tasks.filters.all")}
                clearable
              />
            </InputField>
            <InputField label={t("workspace_tasks.filters.order_by")}>
              <select className="rounded border border-subtle bg-layer-1 px-2 py-1.5 text-body-xs" value={orderBy} onChange={(e) => setOrderBy(e.target.value)}>
                <option value="-updated_at">{t("workspace_tasks.sort.updated_at")}</option>
                <option value="-created_at">{t("workspace_tasks.sort.created_at")}</option>
                <option value="-priority">{t("workspace_tasks.sort.priority")}</option>
                <option value="target_date">{t("workspace_tasks.sort.target_date")}</option>
              </select>
            </InputField>
          </div>

          {canEdit && selected.size > 0 && (
            <div className="flex flex-wrap gap-2">
              <select className="rounded border border-subtle bg-layer-1 px-2 py-1 text-body-xs" value={bulkPriority} onChange={(e) => setBulkPriority(e.target.value)}>
                <option value="">{t("workspace_tasks.bulk.set_priority")}</option>
                {ISSUE_PRIORITIES.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.title}
                  </option>
                ))}
              </select>
              <Button
                variant="secondary"
                size="sm"
                stretch="auto"
                label={t("workspace_tasks.bulk.apply_priority")}
                disabled={!bulkPriority}
                onClick={() => bulkToast({ priority: bulkPriority })}
              />
              <MemberSelect
                variant="select-md"
                value={bulkAssignees[0]}
                onChange={(v) => setBulkAssignees(v ? [v] : [])}
                placeholder={t("workspace_tasks.bulk.assign")}
              />
              <Button
                variant="secondary"
                size="sm"
                stretch="auto"
                label={t("workspace_tasks.bulk.apply_assign")}
                disabled={bulkAssignees.length === 0}
                onClick={() => bulkToast({ assignee_ids: bulkAssignees })}
              />
              <Button variant="secondary" size="sm" stretch="auto" label={t("workspace_tasks.bulk.export")} onClick={exportCsv} />
              <Button variant="secondary" size="sm" stretch="auto" label={t("workspace_tasks.bulk.archive")} onClick={() => setConfirmArchive(true)} />
            </div>
          )}

          <div className="overflow-x-auto rounded-md border border-subtle">
            <table className="w-full min-w-[720px] text-left text-body-xs">
              <thead className="bg-layer-1 text-tertiary">
                <tr>
                  {canEdit && (
                    <th className="p-2">
                      <input type="checkbox" checked={allSelected} onChange={toggleAll} aria-label={t("workspace_tasks.table.select_all")} />
                    </th>
                  )}
                  <th className="p-2">{t("workspace_tasks.table.work_item")}</th>
                  <th className="p-2">{t("workspace_tasks.table.project")}</th>
                  <th className="p-2">{t("workspace_tasks.table.priority")}</th>
                  <th className="p-2">{t("workspace_tasks.table.state")}</th>
                  <th className="p-2">{t("workspace_tasks.table.due")}</th>
                  <th className="p-2">{t("workspace_tasks.table.blocked")}</th>
                </tr>
              </thead>
              <tbody>
                {isLoading && (
                  <tr>
                    <td colSpan={7} className="p-4 text-tertiary">
                      {t("common.loading")}
                    </td>
                  </tr>
                )}
                {!isLoading && rows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-4 text-tertiary">
                      {t("workspace_tasks.table.empty")}
                    </td>
                  </tr>
                )}
                {rows.map((row) => (
                  <tr key={row.id} className="border-t border-subtle hover:bg-layer-1">
                    {canEdit && (
                      <td className="p-2">
                        <input
                          type="checkbox"
                          checked={selected.has(row.id)}
                          onChange={() => {
                            const next = new Set(selected);
                            if (next.has(row.id)) next.delete(row.id);
                            else next.add(row.id);
                            setSelected(next);
                          }}
                        />
                      </td>
                    )}
                    <td className="p-2">
                      <Link
                        href={`/${slug}/projects/${row.project_id}/issues/${row.id}`}
                        className="text-accent-primary hover:underline"
                      >
                        {row.project_identifier}-{row.sequence_id} {row.name}
                      </Link>
                      {row.is_overdue && <span className="ml-2 text-caption text-red-500">{t("workspace_tasks.overdue")}</span>}
                    </td>
                    <td className="p-2">{row.project_identifier}</td>
                    <td className="p-2">{row.priority}</td>
                    <td className="p-2">{row.state_name}</td>
                    <td className="p-2">{row.target_date ?? "—"}</td>
                    <td className="p-2">{row.blocked_by_count ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section>
            <h2 className="text-body-sm-semibold text-secondary">{t("workspace_tasks.audit.title")}</h2>
            <ul className="mt-2 space-y-1 text-body-xs text-tertiary">
              {(auditData?.results ?? []).slice(0, 8).map((e: { id: string; action: string; actor_email: string; created_at: string }) => (
                <li key={e.id}>
                  {e.action} — {e.actor_email} — {new Date(e.created_at).toLocaleString()}
                </li>
              ))}
              {!(auditData?.results?.length) && <li>{t("workspace_tasks.audit.empty")}</li>}
            </ul>
          </section>

          <ConfirmDialog
            isOpen={confirmArchive}
            isSubmitting={false}
            handleClose={() => setConfirmArchive(false)}
            handleSubmit={() => {
              setConfirmArchive(false);
              bulkToast({}, "archive", true);
            }}
            title={t("workspace_tasks.bulk.confirm_archive_title")}
            content={t("workspace_tasks.bulk.confirm_archive_content", { count: selected.size })}
            variant="danger"
          />
        </>
      )}

      {tab === "dependencies" && (
        <div className="space-y-2 text-body-xs">
          <p>{t("workspace_tasks.dependencies.blocked_count", { count: depsData?.blocked_count ?? 0 })}</p>
          <ul className="space-y-1">
            {(depsData?.relations ?? []).map((r: { id: string; issue_name: string; relation_type: string; related_name: string; project: string }) => (
              <li key={r.id} className="rounded border border-subtle p-2">
                <span className="font-medium">{r.project}</span> {r.issue_name} — {r.relation_type} — {r.related_name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "milestones" && (
        <div className="space-y-3">
          <ul className="space-y-2 text-body-xs">
            {(milestones ?? []).map((m) => (
              <li key={m.id} className="rounded border border-subtle p-3">
                <div className="font-medium">{m.name}</div>
                <div className="text-tertiary">
                  {m.target_date} · {m.status} · {t("workspace_tasks.milestones.completion", { pct: m.completion_pct })}
                </div>
              </li>
            ))}
            {!milestones?.length && <li className="text-tertiary">{t("workspace_tasks.milestones.empty")}</li>}
          </ul>
        </div>
      )}

      {tab === "automation" && (
        <div className="space-y-4 text-body-xs">
          {canEdit && (
            <div className="flex flex-wrap items-end gap-2">
              <Input value={newRuleName} onChange={(e) => setNewRuleName(e.target.value)} placeholder={t("workspace_tasks.automation.rule_name")} />
              <select className="rounded border border-subtle px-2 py-1" value={newRuleTrigger} onChange={(e) => setNewRuleTrigger(e.target.value)}>
                <option value="overdue">{t("workspace_tasks.automation.trigger.overdue")}</option>
                <option value="state_change">{t("workspace_tasks.automation.trigger.state_change")}</option>
                <option value="priority_change">{t("workspace_tasks.automation.trigger.priority_change")}</option>
              </select>
              <Button
                variant="primary"
                size="sm"
                stretch="auto"
                label={t("workspace_tasks.automation.add_rule")}
                onClick={() => {
                  if (!newRuleName) return;
                  setPromiseToast(
                    service
                      .createAutomationRule(slug, {
                        name: newRuleName,
                        trigger: newRuleTrigger,
                        conditions: {},
                        actions: [{ type: "notify", user_id: workspaceMemberIds?.[0] }],
                        enabled: true,
                      })
                      .then(() => {
                        mutateRules();
                        setNewRuleName("");
                      }),
                    {
                      loading: t("common.loading"),
                      success: { title: t("toast.success"), message: () => t("workspace_tasks.automation.created") },
                      error: { title: t("toast.error"), message: () => t("workspace_tasks.bulk.error") },
                    }
                  );
                }}
              />
            </div>
          )}
          <ul className="space-y-2">
            {(rules ?? []).map((rule) => (
              <li key={rule.id} className="flex items-center justify-between rounded border border-subtle p-2">
                <span>
                  {rule.name} ({rule.trigger}) {rule.enabled ? "" : `— ${t("workspace_tasks.automation.disabled")}`}
                </span>
                {canEdit && (
                  <Button
                    variant="secondary"
                    size="sm"
                    stretch="auto"
                    label={rule.enabled ? t("workspace_tasks.automation.disable") : t("workspace_tasks.automation.enable")}
                    onClick={() =>
                      service.patchAutomationRule(slug, rule.id, { enabled: !rule.enabled }).then(() => mutateRules())
                    }
                  />
                )}
              </li>
            ))}
          </ul>
          <h3 className="text-body-sm-semibold">{t("workspace_tasks.automation.runs_title")}</h3>
          <ul className="text-tertiary">
            {(runs ?? []).slice(0, 15).map((run: { id: string; rule_name: string; status: string; created_at: string }) => (
              <li key={run.id}>
                {run.rule_name} — {run.status} — {new Date(run.created_at).toLocaleString()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "reports" && report && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded border border-subtle p-4">
            <h3 className="text-body-sm-semibold">{t("workspace_tasks.reports.summary")}</h3>
            <ul className="mt-2 text-body-xs">
              <li>{t("workspace_tasks.reports.total")}: {report.open}</li>
              <li>{t("workspace_tasks.reports.completed")}: {report.completed}</li>
              <li>{t("workspace_tasks.reports.overdue")}: {report.overdue}</li>
            </ul>
          </div>
          <div className="rounded border border-subtle p-4">
            <h3 className="text-body-sm-semibold">{t("workspace_tasks.reports.by_project")}</h3>
            <ul className="mt-2 text-body-xs">
              {Object.entries(report.by_project).map(([k, v]) => (
                <li key={k}>
                  {k}: {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded border border-subtle p-4 md:col-span-2">
            <h3 className="text-body-sm-semibold">{t("workspace_tasks.reports.by_assignee")}</h3>
            <ul className="mt-2 text-body-xs">
              {Object.entries(report.by_assignee).map(([k, v]) => (
                <li key={k}>
                  {k}: {v}
                </li>
              ))}
            </ul>
          </div>
          {isAdmin && escCfg && (
            <div className="rounded border border-subtle p-4 md:col-span-2">
              <h3 className="text-body-sm-semibold">{t("workspace_tasks.escalation.title")}</h3>
              <div className="mt-2 flex flex-wrap gap-3">
                <InputField label={t("workspace_tasks.escalation.lead_days")}>
                  <Input
                    type="number"
                    defaultValue={escCfg.lead_escalate_days}
                    onBlur={(e) =>
                      service.updateEscalationConfig(slug, { lead_escalate_days: Number(e.target.value) }).then(() => mutateEsc())
                    }
                  />
                </InputField>
                <InputField label={t("workspace_tasks.escalation.admin_days")}>
                  <Input
                    type="number"
                    defaultValue={escCfg.admin_escalate_days}
                    onBlur={(e) =>
                      service.updateEscalationConfig(slug, { admin_escalate_days: Number(e.target.value) }).then(() => mutateEsc())
                    }
                  />
                </InputField>
              </div>
            </div>
          )}
        </div>
      )}
    </ContentWrapper>
  );
});