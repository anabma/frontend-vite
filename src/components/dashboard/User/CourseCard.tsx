import { Card, Button, CardBody, CardHeader } from "@heroui/react"

interface CourseCardProps {
    Progress: string,
    CourseName: string,
    CourseDescription: string,
    CourseLink: string
}
//TODO
// ändra progress komponenten när/om funktionalitet finns.
export default function CourseCard({ Progress, CourseName, CourseDescription, CourseLink }: CourseCardProps) {


    return (
        <Card className="flex flex-row max-h-[250px] min-h-[200px]">
            <div className="w-7/12 p-4">
                <CardHeader className="flex justify-between">
                    <h3 className="text-xl font-semibold">{CourseName}</h3>
                    <Button color="success" isDisabled size="sm" radius="full">
                        {Progress}
                    </Button>
                </CardHeader>
                <CardBody className="pt-4">
                    <p className="overflow-hidden line-clamp-3">{CourseDescription}</p>
                </CardBody>
            </div>
            <div className="relative w-5/12">
                <img src="https://www.svtstatic.se/image-news/1280/16:9/0.5/0.5/e-20246274-1543834030000" className="absolute inset-0 w-full h-full object-fill" alt="fin bild" />
                <Button
                    as="a"
                    size="sm"
                    color="warning"
                    className="absolute bottom-4 right-4"
                    href={"https://www.learnifier.com/api/" + CourseLink}
                    target="_blank"
                >
                    Öppna kursen
                </Button>
            </div>
        </Card>
    )
}