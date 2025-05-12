import { Textarea } from "@heroui/input";
import { Button } from "@heroui/react";
import { useState } from "react";

interface PopUpInputPros {
    content: string;
    label: string;
    page: string;
    titleOrText: string;
    sectionId: string;
    onCancel: () => void;
    onSave: () => void;
}

export default function PopUpInput({ content, label, page, titleOrText, sectionId, onCancel, onSave }: PopUpInputPros) {

    const [text, setText] = useState(content);
    const updatePageSection = async () => {
        try {
            const response = await fetch(`http://localhost:3000/pages/${page}/${sectionId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                // credentials: "include",
                body: JSON.stringify({
                    titleOrText,
                    updatedData: text
                }),
            });

            if (response.ok) {
                const { data } = await response.json();
                return data;
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    }
    return (
        <>
            <Textarea
                size="lg"
                variant="bordered"
                label={label}
                placeholder={`Skriv in vad du vill ändra ${titleOrText} till`}
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <div className="mt-3">
                <Button className="mx-0.5" variant="ghost" color="success" onPress={() => {
                    updatePageSection();
                    setText("");
                    onCancel();
                    onSave();
                }}>
                    Spara
                </Button>
                <Button className="mx-0.5" variant="ghost" color="danger" onPress={() => {
                    setText("");
                    onCancel();
                }}>
                    Avbryt
                </Button>
            </div>
        </>
    )
}