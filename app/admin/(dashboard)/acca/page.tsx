"use client";

import { AdminResourceShell } from "@/components/admin/resource-shell";
import { AccaExamForm } from "@/components/admin/forms/acca-exam-form";
import { useAdminResource } from "@/hooks/use-admin-resource";
import { TableCell } from "@/components/ui/table";
import type { AccaExam } from "@/models/types";

export default function AdminAccaPage() {
  const { listQuery, createMutation, updateMutation, removeMutation } =
    useAdminResource<AccaExam>("acca-exams");

  return (
    <AdminResourceShell<AccaExam>
      title="ACCA Journey"
      description="Exam records — order, stage, and count are entirely admin-driven."
      items={listQuery.data}
      isLoading={listQuery.isLoading}
      isError={listQuery.isError}
      columns={["Order", "Code", "Title", "Status"]}
      renderRow={(item) => (
        <>
          <TableCell>{item.journeyOrder}</TableCell>
          <TableCell>{item.code}</TableCell>
          <TableCell>{item.title}</TableCell>
          <TableCell>{item.status}</TableCell>
        </>
      )}
      onDelete={(id) => removeMutation.mutate(id)}
      renderForm={({ item, close }) => (
        <AccaExamForm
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
