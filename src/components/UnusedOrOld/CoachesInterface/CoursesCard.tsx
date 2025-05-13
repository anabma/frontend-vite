import { Button } from "@heroui/react";

export default function CoursesCard({
  avaliableAmount,
  usedAmount,
}: {
  avaliableAmount: number | undefined;
  usedAmount: number | undefined;
}) {
  return (
    <div className="bg-yellow-400 p-4 rounded-[8px]">
      <h1 className="text-lg">Kursplatser</h1>
      <div>
        <span>Tillgängliga: </span>
        {avaliableAmount}
      </div>
      <div>
        <span>Använda: </span>
        {usedAmount}
      </div>
      <div>
        <span>Lediga: </span>
        {avaliableAmount! - usedAmount!}
      </div>
      <Button className="mt-2" color="primary">Ändra abonnemang</Button>
    </div>
  );
}
