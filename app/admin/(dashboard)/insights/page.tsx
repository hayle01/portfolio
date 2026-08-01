"use client";

import { AdminResourceShell } from "@/components/admin/resource-shell";
import { PostForm } from "@/components/admin/forms/post-form";
import { useAdminResource } from "@/hooks/use-admin-resource";
import { TableCell } from "@/components/ui/table";
import type { Post } from "@/models/types";

export default function AdminInsightsPage() {
  const { listQuery, createMutation, updateMutation, removeMutation } =
    useAdminResource<Post>("posts");

  return (
    <AdminResourceShell<Post>
      title="Insights"
      description="Blog articles for the finance and career journal."
      items={listQuery.data}
      isLoading={listQuery.isLoading}
      isError={listQuery.isError}
      columns={["Title", "Category", "Status"]}
      renderRow={(item) => (
        <>
          <TableCell>{item.title}</TableCell>
          <TableCell>{item.category}</TableCell>
          <TableCell>{item.status}</TableCell>
        </>
      )}
      onDelete={(id) => removeMutation.mutate(id)}
      renderForm={({ item, close }) => (
        <PostForm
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
