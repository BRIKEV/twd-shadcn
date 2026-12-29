import { useCallback, useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";

import {
  getMembers,
  removeMember,
  roleLabel,
  updateRole,
  type AssignableRole,
  type Member,
  type Role,
} from "@/api/members";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { createColumns } from "./columns";
import { InviteDialog } from "./invite-dialog";

const ROLE_FILTERS: ("all" | Role)[] = ["all", "owner", "admin", "member", "viewer"];

export function TeamMembers() {
  // null while the first request is on its way
  const [members, setMembers] = useState<Member[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [toRemove, setToRemove] = useState<Member | null>(null);
  const [removing, setRemoving] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const load = useCallback(
    () => getMembers().then(setMembers, () => setLoadError(true)),
    []
  );
  useEffect(() => {
    load();
  }, [load]);

  const changeRole = useCallback(async (member: Member, role: AssignableRole) => {
    try {
      const updated = await updateRole(member.id, role);
      setMembers((current) => current?.map((m) => (m.id === updated.id ? updated : m)) ?? null);
      toast.success(`${updated.name} has a new role: ${updated.role}`);
    } catch (error) {
      toast.error((error as Error).message);
    }
  }, []);

  const confirmRemove = async () => {
    if (!toRemove) return;
    setRemoving(true);
    try {
      await removeMember(toRemove.id);
      setMembers((current) => current?.filter((m) => m.id !== toRemove.id) ?? null);
      toast.success(`${toRemove.name} was removed`);
      setToRemove(null);
    } catch (error) {
      toast.error((error as Error).message);
    }
    setRemoving(false);
  };

  const data = useMemo(() => members ?? [], [members]);
  const columns = useMemo(
    () => createColumns({ onRoleChange: changeRole, onRemove: setToRemove }),
    [changeRole]
  );
  const table = useReactTable({
    data,
    columns,
    getRowId: (member) => member.id,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: { sorting, columnFilters, columnVisibility },
  });

  if (loadError) {
    return (
      <div role="alert" className="flex flex-col items-center gap-4 py-12 text-center">
        <p>The team could not be loaded.</p>
        <Button
          variant="outline"
          onClick={() => {
            setLoadError(false);
            load();
          }}
        >
          Try again
        </Button>
      </div>
    );
  }
  if (!members) {
    return (
      <p role="status" className="py-12 text-center text-muted-foreground">
        Loading members...
      </p>
    );
  }

  const rows = table.getRowModel().rows;
  const roleFilter = (table.getColumn("role")?.getFilterValue() as string) ?? "all";

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          aria-label="Filter by name"
          placeholder="Filter by name..."
          className="w-full sm:w-56"
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.getColumn("name")?.setFilterValue(event.target.value)}
        />
        <Select
          value={roleFilter}
          onValueChange={(role) =>
            table.getColumn("role")?.setFilterValue(role === "all" ? undefined : role)
          }
        >
          <SelectTrigger aria-label="Filter by role">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            {ROLE_FILTERS.map((role) => (
              <SelectItem key={role} value={role}>
                {role === "all" ? "All roles" : roleLabel(role)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  className="capitalize"
                  checked={column.getIsVisible()}
                  onCheckedChange={(visible) => column.toggleVisibility(visible)}
                >
                  {column.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="sm:ml-auto">
          <InviteDialog
            onInvited={(member) => {
              setMembers((current) => [...(current ?? []), member]);
              toast.success(`Invite sent to ${member.email}`);
            }}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={table.getVisibleLeafColumns().length}
                  className="h-24 text-center text-muted-foreground"
                >
                  {members.length === 0 ? "No members yet." : "No members match the filters."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="text-sm text-muted-foreground">
        {`Showing ${rows.length} of ${members.length} members`}
      </p>

      <AlertDialog
        open={toRemove !== null}
        onOpenChange={(open) => {
          if (!open && !removing) setToRemove(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{`Remove ${toRemove?.name}?`}</AlertDialogTitle>
            <AlertDialogDescription>
              They lose access to the team right away. You can invite them again later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={removing}>Cancel</AlertDialogCancel>
            <Button variant="destructive" disabled={removing} onClick={confirmRemove}>
              {removing ? "Removing..." : "Remove member"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
