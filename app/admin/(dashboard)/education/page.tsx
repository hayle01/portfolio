"use client";

import { AdminResourceShell } from "@/components/admin/resource-shell";
import { EducationForm } from "@/components/admin/forms/education-form";
import { useAdminResource } from "@/hooks/use-admin-resource";
import { TableCell } from "@/components/ui/table";
import type { Education } from "@/models/types";

export default function AdminEducationPage() {
  const { listQuery, createMutation, updateMutation, removeMutation } =
    useAdminResource<Education>("education");

  return (
    <AdminResourceShell<Education>
      title="Education"
      items={listQuery.data}
      isLoading={listQuery.isLoading}
      isError={listQuery.isError}
      columns={["Title", "Institution", "Status"]}
      renderRow={(item) => (
        <>
          <TableCell>{item.title}</TableCell>
          <TableCell>{item.institution}</TableCell>
          <TableCell>{item.isPublished ? "Published" : "Draft"}</TableCell>
        </>
      )}
      onDelete={(id) => removeMutation.mutate(id)}
      renderForm={({ item, close }) => (
        <EducationForm
          item={item}
          submitting={createMutation.isPending || updateMutation.isPending}
          onSubmit={(input) => {
            if (item) updateMutation.mutate({ id: item._id, input }, { onSuccess: close });
            else createMutation.mutate(input, { onSuccess: close });
          }}
        />
      )}
    />
  );
}
