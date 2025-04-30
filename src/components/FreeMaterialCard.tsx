import { Card, CardBody, Button } from "@heroui/react";
import { IDocumentsProps } from "@/types/models/free-material";
import { Icon } from "@iconify/react/dist/iconify.js";

export default function FreeMaterialCard({
  title,
  description,
  fileURL,
}: IDocumentsProps) {
  return (
    <Card className="bg-slate-400">
      <CardBody className="flex-row items-center justify-between">
        <div className="flex flex-row text-white">
          <Icon icon="mage:light-bulb" className="text-7xl text-white mr-4" />
          <div className="">
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
        </div>
        <a href={fileURL}>
          <Button className="w-32 bg-yellow-200 font-semibold">
            Ladda ner
            <img src="/Download_icon.svg" alt="download-icon" className="w-6" />
          </Button>
        </a>
      </CardBody>
    </Card>
  );
}
