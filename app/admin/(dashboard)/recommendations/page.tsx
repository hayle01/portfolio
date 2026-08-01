"use client";

import { AdminResourceShell } from "@/components/admin/resource-shell";
import { RecommendationForm } from "@/components/admin/forms/recommendation-form";
import { useAdminResource } from "@/hooks/use-admin-resource";
import { TableCell } from "@/components/ui/table";
import type { Recommendation } from "@/models/types";

export default function AdminRecommendationsPage() {
  const { listQuery, createMutation, updateMutation, removeMutation } =
    useAdminResource<Recommendation>("recommendations");

  return (
    <AdminResourceShell<Recommendation>
      title="Recommendations"
      description="A recommendation only appears publicly once consent is confirmed and it is published."
      items={listQuery.data}
      isLoading={listQuery.isLoading}
      isError={listQuery.isError}
      columns={["Name", "Organization", "Consent", "Status"]}
      renderRow={(item) => (
        <>
          <TableCell>{item.personName}</TableCell>
          <TableCell>{item.organization}</TableCell>
          <TableCell>{item.consentConfirmed ? "Confirmed" : "Not confirmed"}</TableCell>
          <TableCell>{item.isPublished ? "Published" : "Draft"}</TableCell>
        </>
      )}
      onDelete={(id) => removeMutation.mutate(id)}
      renderForm={({ item, close }) => (
        <RecommendationForm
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
