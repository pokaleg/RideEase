"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Pagination,
  Card,
  CardBody,
} from "@nextui-org/react";
import api from "@/lib/axios";
import { Users } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get("/api/v1/customer/bookings/all");
        const bookings: any[] = response.data || [];
        // Extract unique customers from bookings
        const seen = new Set<string>();
        const uniqueUsers: User[] = [];
        bookings.forEach((b) => {
          const c = b.customer;
          if (c && !seen.has(c.emailID)) {
            seen.add(c.emailID);
            uniqueUsers.push({
              _id: String(c.userID ?? c.emailID),
              name: c.name,
              email: c.emailID,
              role: c.role || "customer",
            });
          }
        });
        setUsers(uniqueUsers);
      } catch {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const pages = Math.max(1, Math.ceil(users.length / rowsPerPage));
  const paginatedUsers = users.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div className="max-w-7xl mx-auto">
      <PageHeader
        label="Manage"
        title="Users"
        subtitle={`${users.length} registered account${users.length !== 1 ? "s" : ""}`}
      />

      <Card className="glass border border-white/10">
        <CardBody>
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl mb-4 text-sm">
              {error}
            </div>
          )}

          {loading ? (
            <LoadingState message="Loading users..." />
          ) : users.length === 0 ? (
            <EmptyState icon={Users} title="No users yet" description="Registered users will appear here" />
          ) : (
            <Table
              aria-label="Users table"
              classNames={{
                wrapper: "bg-transparent",
                th: "bg-white/5 text-slate-400 font-semibold",
                td: "text-slate-300",
              }}
              bottomContent={
                pages > 1 && (
                  <div className="flex justify-center py-2">
                    <Pagination total={pages} color="primary" page={page} onChange={setPage} />
                  </div>
                )
              }>
              <TableHeader>
                <TableColumn>NAME</TableColumn>
                <TableColumn>EMAIL</TableColumn>
                <TableColumn>ROLE</TableColumn>
              </TableHeader>
              <TableBody>
                {paginatedUsers.map((user) => (
                  <TableRow key={user._id}>
                    <TableCell className="text-white font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <StatusBadge status={user.role} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
