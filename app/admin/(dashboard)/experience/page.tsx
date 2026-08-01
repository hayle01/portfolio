"use client";

import { AdminResourceShell } from "@/components/admin/resource-shell";
import { ExperienceForm } from "@/components/admin/forms/experience-form";
import { useAdminResource } from "@/hooks/use-admin-resource";
import { TableCell } from "@/components/ui/table";
import type { Experience } from "@/models/types";

export default function AdminExperiencePage() {
  const { listQuery, createMutation, updateMutation, removeMutation } =
    useAdminResource<Experience>("experiences");

  return (
    <AdminResourceShell<Experience>
      title="Experience"
      description="Work history shown in the public timeline."
      items={listQuery.data}
      isLoading={listQuery.isLoading}
      isError={listQuery.isError}
      columns={["Role", "Organization", "Status"]}
      renderRow={(item) => (
        <>
          <TableCell>{item.role}</TableCell>
          <TableCell>{item.organization}</TableCell>
          <TableCell>{item.isPublished ? "Published" : "Draft"}</TableCell>
        </>
      )}
      onDelete={(id) => removeMutation.mutate(id)}
      renderForm={({ item, close }) => (
        <ExperienceForm
          item={item}
          submitting={createMutation.isPending || updateMutation.isPending}
          onSubmit={(input) => {
            if (item) {
              updateMutation.mutate({ id: item._id, input }, { onSuccess: close });
            } else {
              createMutation.mutate(input, { onSuccess: close });
            }
          }}
        />
      )}
    />
  );
}
