import * as React from "react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type DataTableColumn<TData> = {
  key: keyof TData | string
  header: React.ReactNode
  cell?: (row: TData, rowIndex: number) => React.ReactNode
}

type DataTableProps<TData extends Record<string, unknown>> = {
  columns: DataTableColumn<TData>[]
  data: TData[]
}

function DataTable<TData extends Record<string, unknown>>({
  columns,
  data,
}: DataTableProps<TData>) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={String(column.key)}>{column.header}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell className="h-24 text-center text-muted-foreground" colSpan={columns.length}>
              No results.
            </TableCell>
          </TableRow>
        ) : (
          data.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {columns.map((column) => (
                <TableCell key={`${rowIndex}-${String(column.key)}`}>
                  {column.cell ? column.cell(row, rowIndex) : String(row[column.key as keyof TData] ?? "")}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}

export { DataTable, type DataTableColumn }
