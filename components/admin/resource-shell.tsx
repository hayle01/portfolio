"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
} from "@/components/ui/drawer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Shared list/drawer chrome for every simple content editor. Callers
// supply column headers + a row renderer + a form renderer; this handles
// loading/empty/error states, the "new record" drawer, and edit-in-place.
export function AdminResourceShell<T extends { _id: string }>({
  title,
  description,
  items,
  isLoading,
  isError,
  columns,
  renderRow,
  renderForm,
  onDelete,
  emptyLabel = "No records yet.",
}: {
  title: string;
  description?: string;
  items: T[] | undefined;
  isLoading: boolean;
  isError: boolean;
  columns: string[];
  renderRow: (item: T) => ReactNode;
  renderForm: (props: { item: T | null; close: () => void }) => ReactNode;
  onDelete: (id: string) => void;
  emptyLabel?: string;
}) {
  const [drawerItem, setDrawerItem] = useState<T | null | undefined>(undefined);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{title}</h1>
          {description && <p className="text-sm text-slate">{description}</p>}
        </div>
        <Button onClick={() => setDrawerItem(null)}>New</Button>
      </div>

      {isLoading && <p className="text-sm text-slate">Loading…</p>}
      {isError && <p className="text-sm text-danger">Failed to load records. Please retry.</p>}
      {!isLoading && !isError && items?.length === 0 && (
        <p className="text-sm text-slate">{emptyLabel}</p>
      )}

      {!isLoading && !isError && items && items.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column}>{column}</TableHead>
              ))}
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item._id}>
                {renderRow(item)}
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => setDrawerItem(item)}>
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (confirm("Delete this record? This cannot be undone.")) {
                          onDelete(item._id);
                        }
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <Drawer
        open={drawerItem !== undefined}
        onOpenChange={(open) => !open && setDrawerItem(undefined)}
        swipeDirection="right"
      >
        <DrawerContent className="ml-auto h-full w-full max-w-lg">
          <DrawerHeader>
            <DrawerTitle>{drawerItem ? `Edit ${title}` : `New ${title}`}</DrawerTitle>
          </DrawerHeader>
          <div className="flex-1 overflow-y-auto px-4">
            {drawerItem !== undefined &&
              renderForm({ item: drawerItem, close: () => setDrawerItem(undefined) })}
          </div>
          <DrawerFooter />
        </DrawerContent>
      </Drawer>
    </div>
  );
}
