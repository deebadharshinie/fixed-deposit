"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import { type YearlyBreakdown } from "@/types"
import { formatCurrency } from "@/lib/utils"

interface BreakdownTableProps {
  data: YearlyBreakdown[]
}

export function BreakdownTable({ data }: BreakdownTableProps) {
  return (
    <ScrollArea className="h-80 rounded-md border">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="w-[80px] text-center">Year</TableHead>
            <TableHead>Opening Balance</TableHead>
            <TableHead>Interest Earned</TableHead>
            <TableHead>Closing Balance</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.year}>
              <TableCell className="font-medium text-center">{item.year}</TableCell>
              <TableCell>{formatCurrency(item.openingBalance)}</TableCell>
              <TableCell className="text-primary font-medium">{formatCurrency(item.interestEarned)}</TableCell>
              <TableCell>{formatCurrency(item.closingBalance)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  )
}
