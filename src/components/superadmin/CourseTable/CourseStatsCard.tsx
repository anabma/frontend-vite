import { Card, CardBody, Button } from "@heroui/react";
import { ICourse } from "@/types/models/course";

interface CourseStatsCardProps {
  course: ICourse;
  onClose: () => void;
}

export default function CourseStatsCard({ course, onClose }: CourseStatsCardProps) {
  return (
    <Card>
      <CardBody>
        <div className="relative">
          <h3 className="text-lg font-semibold mb-4">Statistik</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Antal spelare</p>
              <p className="text-2xl font-semibold">{course.playerCount}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Antal tränare</p>
              <p className="text-2xl font-semibold">{course.trainerCount}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Antal köp</p>
              <p className="text-2xl font-semibold">-</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Aktiva användare</p>
              <p className="text-2xl font-semibold">-</p>
            </div>
          </div>
          <Button
            isIconOnly
            color="primary"
            variant="light"
            className="absolute top-0 right-0"
            onPress={onClose}
          >
            ✕
          </Button>
        </div>
      </CardBody>
    </Card>
  );
} 