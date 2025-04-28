import { useState } from "react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function CoursesPage() {
    const [open, setOpen] = useState(false);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Kurser</h1>

            {/* Kurskort */}
            <div className="bg-white p-6 rounded-2xl shadow mb-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-semibold">Spelarutbildningsplan</h2>
                        <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
                    </div>

                    {/* Hantera kursen - knapp */}
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button variant="default" className="bg-green-500 hover:bg-green-600">
                                Hantera kursen
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="rounded-2xl">
                            <DialogHeader>
                                <DialogTitle>Hantera kurs: Spelarutbildningsplan</DialogTitle>
                            </DialogHeader>
                            <div className="mt-4">
                                <p className="text-gray-700">Här kan du redigera kursens inställningar, lägga till spelare eller ändra beskrivning.</p>
                            </div>
                            <DialogFooter>
                                <Button onClick={() => setOpen(false)}>Stäng</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </div>
    );
}