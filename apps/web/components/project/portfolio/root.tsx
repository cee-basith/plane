/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { observer } from "mobx-react";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { EUserPermissions, EUserPermissionsLevel } from "@plane/constants";
import { Button } from "@makeplane/propel/components/button";
import { Input } from "@makeplane/propel/components/input";
import { InputField } from "@makeplane/propel/components/input-field";
import { ContentWrapper } from "@plane/blocks/layout";
import { ConfirmDialog } from "@plane/blocks/dialog";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@makeplane/propel/components/alert-dialog";
import { setPromiseToast } from "@plane/blocks/toast";
import { useTranslation } from "@plane/i18n";
import type { IProjectPortfolioRow, TProjectPortfolioBulkAction } from "@plane/types";
import { MemberSelect } from "@/components/dropdowns/member/member-select";
import { useMember } from "@/hooks/store/use-member";
import { useUserPermissions } from "@/hooks/store/user";
import { ProjectService } from "@/services/project/project.service";
import { PortfolioHealthConfigModal } from "./health-config-modal";

const projectService = new ProjectService();

export const ProjectPortfolioRoot = observer(function ProjectPortfolioRoot() {
  const { workspaceSlug } = useParams();
  const slug = workspaceSlug?.toString() ?? "";
  const { t } = useTranslation();
  const { allowPermissions } = useUserPermissions();
  const { workspaceMemberIds, getUserDetails } = useMember();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [health, setHealth] = useState("");
  const [lead, setLead] = useState("");
  const [category, setCategory] = useState("");
  const [department, setDepartment] = useState("");
  const [orderBy, setOrderBy] = useState("-updated_at");
  const [extraRows, setExtraRows] = useState<IProjectPortfolioRow[]>([]);
  const [nextCursor, setNextCursor] = useState<string | undefined>();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const [confirmArchive, setConfirmArchive] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [healthModal, setHealthModal] = useState(false);
  const [leadModal, setLeadModal] = useState(false);
  const [addMembersModal, setAddMembersModal] = useState(false);
  const [removeMembersModal, setRemoveMembersModal] = useState(false);
  const [metadataModal, setMetadataModal] = useState(false);

  const [bulkMemberIds, setBulkMemberIds] = useState<string[]>([]);
  const [metaCategory, setMetaCategory] = useState("");
  const [metaDepartment, setMetaDepartment] = useState("");
  const [metaClient, setMetaClient] = useState("");
  const [metaPriority, setMetaPriority] = useState("");

  const isWorkspaceAdmin = allowPermissions([EUserPermissions.ADMIN], EUserPermissionsLevel.WORKSPACE, slug);

  const swrKey = slug
    ? `PORTFOLIO_${slug}_${search}_${status}_${health}_${lead}_${category}_${department}_${orderBy}`
    : null;

  const queryParams = useMemo(
    () => ({
      search: search || undefined,
      status: status || undefined,
      health: health || undefined,
      lead: lead || undefined,
      category: category || undefined,
      department: department || undefined,
      order_by: orderBy,
    }),
    [category, department, health, lead, orderBy, search, status]
  );

  const { data, mutate, isLoading } = useSWR(swrKey, () => projectService.getProjectPortfolio(slug, queryParams));

  const summary = data?.extra_stats?.summary;

  const { data: auditData } = useSWR(
    slug ? `PORTFOLIO_AUDIT_${slug}` : null,
    () => projectService.getProjectPortfolioBulkAudit(slug)
  );

  useEffect(() => {
    setExtraRows([]);
    setNextCursor(data?.next_cursor);
  }, [data]);

  const displayRows = useMemo(() => [...(data?.results ?? []), ...extraRows], [data?.results, extraRows]);

  const loadMore = () => {
    if (!nextCursor) return;
    projectService.getProjectPortfolio(slug, { ...queryParams, cursor: nextCursor }).then((next) => {
      setExtraRows((prev) => [...prev, ...next.results]);
      setNextCursor(next.next_cursor);
    });
  };

  const resetPagination = () => {
    setExtraRows([]);
    setNextCursor(data?.next_cursor);
  };

  const allSelected = displayRows.length > 0 && displayRows.every((r) => selected.has(r.id));

  const toggleAll = () => {
    if (allSelected) setSelected(new Set());
    else setSelected(new Set(displayRows.map((r) => r.id)));
  };

  const toggleRow = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const runBulk = useCallback(
    (action: TProjectPortfolioBulkAction, payload?: Record<string, unknown>, confirm = false) => {
      if (!slug || selected.size === 0) return Promise.resolve();
      return projectService
        .projectPortfolioBulk(slug, {
          project_ids: Array.from(selected),
          action,
          confirm,
          payload,
        })
        .then(() => {
          setSelected(new Set());
          resetPagination();
          return mutate();
        });
    },
    [mutate, selected, slug]
  );

  const runBulkToast = (action: TProjectPortfolioBulkAction, payload?: Record<string, unknown>, confirm = false) => {
    setPromiseToast(runBulk(action, payload, confirm), {
      loading: t("project_portfolio.bulk.loading"),
      success: { title: t("toast.success"), message: () => t("project_portfolio.bulk.success") },
      error: { title: t("toast.error"), message: () => t("project_portfolio.bulk.error") },
    });
  };

  const exportCsv = () => {
    if (!slug || selected.size === 0) return;
    setPromiseToast(
      projectService.projectPortfolioBulkExport(slug, Array.from(selected)).then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "projects-export.csv";
        a.click();
        URL.revokeObjectURL(url);
      }),
      {
        loading: t("project_portfolio.bulk.loading"),
        success: { title: t("toast.success"), message: () => t("project_portfolio.bulk.export_success") },
        error: { title: t("toast.error"), message: () => t("project_portfolio.bulk.error") },
      }
    );
  };

  const statItems = useMemo(
    () =>
      summary
        ? [
            { label: t("project_portfolio.stats.total"), value: summary.total },
            { label: t("project_portfolio.stats.active"), value: summary.active },
            { label: t("project_portfolio.stats.completed"), value: summary.completed },
            { label: t("project_portfolio.stats.archived"), value: summary.archived },
          ]
        : [],
    [summary, t]
  );

  const leadOptions = useMemo(
    () => [
      ["", t("project_portfolio.filters.all")],
      ...(workspaceMemberIds?.map((id) => {
        const u = getUserDetails(id);
        return [id, u?.email ?? id] as [string, string];
      }) ?? []),
    ],
    [getUserDetails, t, workspaceMemberIds]
  );

  const statusLabel = (key: string) => t(`project_portfolio.status.${key}` as "project_portfolio.status.active");
  const healthLabel = (key: string) => t(`project_portfolio.health.${key}` as "project_portfolio.health.healthy");

  return (
    <ContentWrapper className="p-4 md:p-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-body-md-semibold text-primary">{t("project_portfolio.title")}</h1>
          {isWorkspaceAdmin && (
            <Button
              variant="secondary"
              size="md"
              stretch="auto"
              label={t("project_portfolio.health_config.title")}
              onClick={() => setHealthModal(true)}
            />
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {statItems.map((s) => (
            <div key={s.label} className="rounded-lg border border-subtle bg-layer-1 px-3 py-2">
              <div className="text-heading-sm-semibold">{s.value}</div>
              <div className="text-caption-sm-regular text-tertiary">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <Input
            size="md"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              resetPagination();
            }}
            placeholder={t("project_portfolio.search_placeholder")}
          />
          <FilterSelect
            label={t("project_portfolio.filters.status")}
            value={status}
            onChange={(v) => {
              setStatus(v);
              resetPagination();
            }}
            options={[
              ["", t("project_portfolio.filters.all")],
              ["active", statusLabel("active")],
              ["completed", statusLabel("completed")],
              ["archived", statusLabel("archived")],
              ["planning", statusLabel("planning")],
              ["on_hold", statusLabel("on_hold")],
            ]}
          />
          <FilterSelect
            label={t("project_portfolio.filters.health")}
            value={health}
            onChange={(v) => {
              setHealth(v);
              resetPagination();
            }}
            options={[
              ["", t("project_portfolio.filters.all")],
              ["healthy", healthLabel("healthy")],
              ["at_risk", healthLabel("at_risk")],
              ["critical", healthLabel("critical")],
              ["inactive", healthLabel("inactive")],
            ]}
          />
          <FilterSelect
            label={t("project_portfolio.filters.lead")}
            value={lead}
            onChange={(v) => {
              setLead(v);
              resetPagination();
            }}
            options={leadOptions}
          />
          <Input
            size="md"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              resetPagination();
            }}
            placeholder={t("project_portfolio.filters.category")}
          />
          <Input
            size="md"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              resetPagination();
            }}
            placeholder={t("project_portfolio.filters.department")}
          />
          <FilterSelect
            label={t("project_portfolio.filters.order_by")}
            value={orderBy}
            onChange={(v) => {
              setOrderBy(v);
              resetPagination();
            }}
            options={[
              ["-updated_at", t("project_portfolio.sort.updated_at")],
              ["-created_at", t("project_portfolio.sort.created_at")],
              ["name", t("project_portfolio.sort.name")],
              ["-last_activity", t("project_portfolio.sort.last_activity")],
              ["portfolio_category", t("project_portfolio.sort.portfolio_category")],
            ]}
          />
        </div>

        {selected.size > 0 && isWorkspaceAdmin && (
          <div className="flex flex-wrap gap-2 rounded-lg border border-subtle bg-layer-2 p-2">
            <Button
              variant="secondary"
              size="sm"
              stretch="auto"
              label={t("project_portfolio.bulk.set_active")}
              onClick={() => runBulkToast("update_status", { lifecycle_status: "active" })}
            />
            <Button
              variant="secondary"
              size="sm"
              stretch="auto"
              label={t("project_portfolio.bulk.set_planning")}
              onClick={() => runBulkToast("update_status", { lifecycle_status: "planning" })}
            />
            <Button
              variant="secondary"
              size="sm"
              stretch="auto"
              label={t("project_portfolio.bulk.set_on_hold")}
              onClick={() => runBulkToast("update_status", { lifecycle_status: "on_hold" })}
            />
            <Button
              variant="secondary"
              size="sm"
              stretch="auto"
              label={t("project_portfolio.bulk.set_completed")}
              onClick={() => runBulkToast("update_status", { lifecycle_status: "completed" })}
            />
            <Button variant="secondary" size="sm" stretch="auto" label={t("project_portfolio.bulk.assign_lead")} onClick={() => setLeadModal(true)} />
            <Button variant="secondary" size="sm" stretch="auto" label={t("project_portfolio.bulk.add_members")} onClick={() => setAddMembersModal(true)} />
            <Button variant="secondary" size="sm" stretch="auto" label={t("project_portfolio.bulk.remove_members")} onClick={() => setRemoveMembersModal(true)} />
            <Button variant="secondary" size="sm" stretch="auto" label={t("project_portfolio.bulk.update_metadata")} onClick={() => setMetadataModal(true)} />
            <Button variant="secondary" size="sm" stretch="auto" label={t("project_portfolio.bulk.export")} onClick={exportCsv} />
            <Button variant="secondary" size="sm" stretch="auto" label={t("project_portfolio.bulk.archive")} onClick={() => setConfirmArchive(true)} />
          </div>
        )}

        <div className="overflow-x-auto rounded-lg border border-subtle">
          <table className="w-full min-w-[1100px] text-left text-body-xs-regular">
            <thead className="bg-layer-2 text-tertiary">
              <tr>
                <th className="px-2 py-2">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label={t("project_portfolio.table.select_all")}
                  />
                </th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.project")}</th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.lead")}</th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.status")}</th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.health")}</th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.category")}</th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.department")}</th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.created")}</th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.last_activity")}</th>
                <th className="px-2 py-2 font-medium">{t("project_portfolio.table.progress")}</th>
              </tr>
            </thead>
            <tbody>
              {!isLoading &&
                displayRows.map((row) => (
                  <tr key={row.id} className="border-t border-subtle">
                    <td className="px-2 py-2">
                      <input
                        type="checkbox"
                        checked={selected.has(row.id)}
                        onChange={() => toggleRow(row.id)}
                        aria-label={t("project_portfolio.table.select_project", { name: row.name })}
                      />
                    </td>
                    <td className="px-2 py-2">
                      <div className="font-medium text-primary">{row.name}</div>
                      <div className="text-tertiary">{row.identifier}</div>
                    </td>
                    <td className="px-2 py-2 text-secondary">{row.project_lead_detail?.email ?? "—"}</td>
                    <td className="px-2 py-2 capitalize text-secondary">{row.status}</td>
                    <td className="px-2 py-2 capitalize text-secondary">{row.health_status}</td>
                    <td className="px-2 py-2 text-secondary">{row.portfolio_category || "—"}</td>
                    <td className="px-2 py-2 text-secondary">{row.portfolio_department || "—"}</td>
                    <td className="px-2 py-2 text-secondary">{formatDate(row.created_at)}</td>
                    <td className="px-2 py-2 text-secondary">{formatDate(row.last_activity_at)}</td>
                    <td className="px-2 py-2 text-secondary">{row.progress_percentage}%</td>
                  </tr>
                ))}
            </tbody>
          </table>
          {!isLoading && displayRows.length === 0 && (
            <div className="px-4 py-8 text-center text-tertiary">{t("project_portfolio.table.empty")}</div>
          )}
        </div>

        {nextCursor && (
          <motionLoadMore onClick={loadMore} label={t("project_portfolio.load_more")} />
        )}

        {summary && summary.categories.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-body-sm-medium text-primary">{t("project_portfolio.categories_heading")}</h3>
            <div className="flex flex-wrap gap-2">
              {summary.categories.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  className="rounded-md border border-subtle px-2 py-1 text-caption-sm-regular hover:bg-layer-2"
                  onClick={() => {
                    setCategory(c.name === "Uncategorized" ? "" : c.name);
                    resetPagination();
                  }}
                >
                  {c.name}: {c.count}
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-2">
          <h3 className="text-body-sm-medium text-primary">{t("project_portfolio.audit.title")}</h3>
          <ul className="divide-y divide-subtle rounded-lg border border-subtle">
            {(auditData?.results ?? []).slice(0, 8).map((e: { id: string; action: string; actor_email: string; created_at: string }) => (
              <li key={e.id} className="px-3 py-2 text-body-xs-regular text-secondary">
                <span className="font-medium text-primary">{e.action}</span> · {e.actor_email} ·{" "}
                {new Date(e.created_at).toLocaleString()}
              </li>
            ))}
            {(!auditData?.results || auditData.results.length === 0) && (
              <li className="px-3 py-4 text-tertiary">{t("project_portfolio.audit.empty")}</li>
            )}
          </ul>
        </section>
      </div>

      <ConfirmDialog
        isOpen={confirmArchive}
        isSubmitting={false}
        handleClose={() => setConfirmArchive(false)}
        handleSubmit={() => {
          runBulkToast("archive", {}, true);
          setConfirmArchive(false);
        }}
        title={t("project_portfolio.bulk.confirm_archive_title")}
        content={t("project_portfolio.bulk.confirm_archive_content", { count: selected.size })}
        variant="danger"
        primaryButtonText={{ default: t("project_portfolio.bulk.archive") }}
        secondaryButtonText={t("common.cancel")}
      />

      <ConfirmDialog
        isOpen={confirmRemove}
        isSubmitting={false}
        handleClose={() => setConfirmRemove(false)}
        handleSubmit={() => {
          runBulkToast("remove_members", { member_ids: bulkMemberIds }, true);
          setConfirmRemove(false);
          setRemoveMembersModal(false);
        }}
        title={t("project_portfolio.bulk.confirm_remove_title")}
        content={t("project_portfolio.bulk.confirm_remove_content", { count: selected.size })}
        variant="danger"
        primaryButtonText={{ default: t("project_portfolio.bulk.remove_members") }}
        secondaryButtonText={t("common.cancel")}
      />

      <PortfolioHealthConfigModal workspaceSlug={slug} isOpen={healthModal} onClose={() => setHealthModal(false)} />

      <BulkMemberModal
        isOpen={leadModal}
        title={t("project_portfolio.bulk.select_lead")}
        onClose={() => setLeadModal(false)}
        workspaceSlug={slug}
        projectIds={[]}
        multi={false}
        onSubmit={(ids) => {
          runBulkToast("assign_lead", { project_lead: ids[0] ?? null });
          setLeadModal(false);
        }}
      />

      <BulkMemberModal
        isOpen={addMembersModal}
        title={t("project_portfolio.bulk.add_members")}
        onClose={() => setAddMembersModal(false)}
        workspaceSlug={slug}
        projectIds={[]}
        multi
        onSubmit={(ids) => {
          runBulkToast("add_members", { member_ids: ids, role: 15 });
          setAddMembersModal(false);
        }}
      />

      <BulkMemberModal
        isOpen={removeMembersModal}
        title={t("project_portfolio.bulk.remove_members")}
        onClose={() => {
          setRemoveMembersModal(false);
        }}
        workspaceSlug={slug}
        projectIds={[]}
        multi
        onSubmit={(ids) => {
          setBulkMemberIds(ids);
          setConfirmRemove(true);
        }}
      />

      <AlertDialog open={metadataModal} onOpenChange={(o) => !o && setMetadataModal(false)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("project_portfolio.bulk.update_metadata")}</AlertDialogTitle>
            <AlertDialogClose />
          </AlertDialogHeader>
          <AlertDialogBody>
            <div className="flex flex-col gap-3">
              <InputField size="md" orientation="vertical" label={t("project_portfolio.bulk.category")} value={metaCategory} onChange={(e) => setMetaCategory(e.target.value)} />
              <InputField size="md" orientation="vertical" label={t("project_portfolio.bulk.department")} value={metaDepartment} onChange={(e) => setMetaDepartment(e.target.value)} />
              <InputField size="md" orientation="vertical" label={t("project_portfolio.bulk.client")} value={metaClient} onChange={(e) => setMetaClient(e.target.value)} />
              <InputField size="md" orientation="vertical" type="number" label={t("project_portfolio.bulk.priority")} value={metaPriority} onChange={(e) => setMetaPriority(e.target.value)} />
              <Button
                variant="primary"
                size="md"
                stretch="full"
                label={t("common.save")}
                onClick={() => {
                  runBulkToast("update_dates", {
                    portfolio_category: metaCategory,
                    portfolio_department: metaDepartment,
                    portfolio_client: metaClient,
                    portfolio_priority: metaPriority ? Number(metaPriority) : null,
                  });
                  setMetadataModal(false);
                }}
              />
            </div>
          </AlertDialogBody>
        </AlertDialogContent>
      </AlertDialog>
    </ContentWrapper>
  );
});

function BulkMemberModal({
  isOpen,
  title,
  onClose,
  multi,
  onSubmit,
}: {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  workspaceSlug: string;
  projectIds: string[];
  multi: boolean;
  onSubmit: (ids: string[]) => void;
}) {
  const { t } = useTranslation();
  const [single, setSingle] = useState<string | null>(null);
  const [multiVal, setMultiVal] = useState<string[]>([]);
  return (
    <AlertDialog open={isOpen} onOpenChange={(o) => !o && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogClose />
        </AlertDialogHeader>
        <AlertDialogBody>
          {multi ? (
            <MemberSelect
              variant="select-md"
              multiple
              value={multiVal}
              onChange={setMultiVal}
              placeholder={t("project_portfolio.bulk.select_members")}
            />
          ) : (
            <MemberSelect
              variant="select-md"
              value={single}
              onChange={setSingle}
              placeholder={t("project_portfolio.bulk.select_lead")}
              clearable
            />
          )}
          <Button
            className="mt-4"
            variant="primary"
            size="md"
            stretch="full"
            label={t("common.save")}
            onClick={() => onSubmit(multi ? multiVal : single ? [single] : [])}
          />
        </AlertDialogBody>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="flex flex-col gap-1 text-caption-sm-regular text-tertiary">
      {label}
      <select
        className="rounded-md border border-subtle bg-layer-1 px-2 py-1.5 text-body-xs-regular text-primary"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map(([v, text]) => (
          <option key={v || "all"} value={v}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

function motionLoadMore({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <div className="flex justify-center">
      <Button variant="secondary" size="md" stretch="auto" onClick={onClick} label={label} />
    </div>
  );
}

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString();
}