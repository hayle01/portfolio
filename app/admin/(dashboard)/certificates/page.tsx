"use client";

import { AdminResourceShell } from "@/components/admin/resource-shell";
import { CertificateForm } from "@/components/admin/forms/certificate-form";
import { useAdminResource } from "@/hooks/use-admin-resource";
import { TableCell } from "@/components/ui/table";
import type { Certificate } from "@/models/types";

export default function AdminCertificatesPage() {
  const { listQuery, createMutation, updateMutation, removeMutation } =
    useAdminResource<Certificate>("certificates");

  return (
    <AdminResourceShell<Certificate>
      title="Certificates"
      items={listQuery.data}
      isLoading={listQuery.isLoading}
      isError={listQuery.isError}
      columns={["Title", "Issuer", "Status"]}
      renderRow={(item) => (
        <>
          <TableCell>{item.title}</TableCell>
          <TableCell>{item.issuer}</TableCell>
          <TableCell>{item.isPublished ? "Published" : "Draft"}</TableCell>
        </>
      )}
      onDelete={(id) => removeMutation.mutate(id)}
      renderForm={({ item, close }) => (
        <CertificateForm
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
