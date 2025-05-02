import { Button, Chip, Card, CardBody } from "@heroui/react";

export default function PaymentsListMobile() {
  return (
    <Card className="flex md:hidden p-2">
      <CardBody className=" flex flex-col justify-between gap-4 border-b-2">
        <div className="flex flex-row justify-between">
          <div>
            <p className="font-semibold text-xl">50.000:-</p>
            <p>Månadsabonnamang</p>
          </div>
          <Chip
            className="capitalize border-none p-0"
            color="success"
            size="md"
            variant="dot"
          >
            Betalad
          </Chip>
        </div>
        <div className="flex flex-row justify-between">
          <div>
            <p className="font-semibold">Datum utfärdat</p>
            <p>25-04-18</p>
          </div>
          <Button className="bg-yellow-400 font-semibold rounded-small h-9">
            Visa faktura
          </Button>
        </div>
      </CardBody>

      <CardBody className=" flex flex-col justify-between gap-4">
        <div className="flex flex-row justify-between">
          <div>
            <p className="font-semibold text-xl">50.000:-</p>
            <p>Månadsabonnamang</p>
          </div>
          <Chip
            className="capitalize border-none p-0"
            color="success"
            size="md"
            variant="dot"
          >
            Betalad
          </Chip>
        </div>
        <div className="flex flex-row justify-between">
          <div>
            <p className="font-semibold">Datum utfärdat</p>
            <p>25-04-18</p>
          </div>
          <Button className="bg-yellow-400 font-semibold rounded-small h-9">
            Visa faktura
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
