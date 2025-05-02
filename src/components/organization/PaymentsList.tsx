import {
  Button,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
} from "@heroui/react";

export default function PaymentsList() {
  return (
    <Table className="hidden md:flex">
      <TableHeader>
        <TableColumn className="bg-white border-b-2">Datum</TableColumn>
        <TableColumn className="bg-white border-b-2">Beskrivning</TableColumn>
        <TableColumn className="bg-white border-b-2">Summa</TableColumn>
        <TableColumn className="bg-white border-b-2">Status</TableColumn>
        <TableColumn className="bg-white border-b-2">Fakturor</TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow key="1" className="border-b-2">
          <TableCell>25-04-18</TableCell>
          <TableCell>Månadsabonnemang</TableCell>
          <TableCell>50.000:-</TableCell>
          <TableCell>
            <Chip
              className="capitalize border-none p-0"
              color="success"
              size="md"
              variant="dot"
            >
              Betalad
            </Chip>
          </TableCell>
          <TableCell>
            <Button className="bg-yellow-400 font-semibold rounded-small h-9">
              Visa faktura
            </Button>
          </TableCell>
        </TableRow>
        <TableRow key="2" className="border-b-2">
          <TableCell>25-03-17</TableCell>
          <TableCell>Månadsabonnamang</TableCell>
          <TableCell>50.000:-</TableCell>
          <TableCell>
            <Chip
              className="capitalize border-none p-0"
              color="danger"
              size="md"
              variant="dot"
            >
              Misslyckad
            </Chip>
          </TableCell>
          <TableCell>
            <Button className="bg-yellow-400 font-semibold rounded-small h-9">
              Visa faktura
            </Button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
