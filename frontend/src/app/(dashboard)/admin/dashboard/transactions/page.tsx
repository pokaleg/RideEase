"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Card,
  CardBody,
} from "@nextui-org/react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { CreditCard } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";

interface Transaction {
  transactionID: number;
  transactionStatus: string;
  transactionType: string;
  transactionDate: string;
  transactionTime: string;
  amount: number;
}

export default function TransactionsPage() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) { router.push("/login"); return; }
        const response = await axios.get("http://localhost:8080/api/v1/customer/payments/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTransactions(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load transactions");
      } finally {
        setIsLoading(false);
      }
    };
    fetchTransactions();
  }, [router]);

  const formatDateTime = (date: string, time: string) =>
    `${new Date(date).toLocaleDateString()} ${time || ""}`;

  return (
    <div className="max-w-7xl mx-auto">
      <PageHeader label="Finance" title="Transactions" subtitle="Complete payment history across all bookings" />

      <Card className="glass border border-white/10">
        <CardBody>
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl mb-4 text-sm">
              {error}
            </div>
          )}

          {isLoading ? (
            <LoadingState message="Loading transactions..." />
          ) : transactions.length === 0 ? (
            <EmptyState icon={CreditCard} title="No transactions yet" description="Transaction records will appear here after bookings are paid" />
          ) : (
            <Table
              aria-label="Transactions table"
              classNames={{
                wrapper: "bg-transparent",
                th: "bg-white/5 text-slate-400 font-semibold",
                td: "text-slate-300",
              }}>
              <TableHeader>
                <TableColumn>ID</TableColumn>
                <TableColumn>Date & Time</TableColumn>
                <TableColumn>Type</TableColumn>
                <TableColumn>Status</TableColumn>
                <TableColumn>Amount</TableColumn>
              </TableHeader>
              <TableBody>
                {transactions.map((t) => (
                  <TableRow key={t.transactionID}>
                    <TableCell className="font-mono text-primary">{t.transactionID}</TableCell>
                    <TableCell>{formatDateTime(t.transactionDate, t.transactionTime)}</TableCell>
                    <TableCell className="text-white">{t.transactionType}</TableCell>
                    <TableCell>
                      <StatusBadge status={t.transactionStatus} />
                    </TableCell>
                    <TableCell className="text-white font-semibold">${t.amount}</TableCell>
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
