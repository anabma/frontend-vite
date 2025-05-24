import { Button, Textarea, addToast } from "@heroui/react";
import { useState } from "react";

interface PopUpInputPros {
    page: string;
    onCancel: () => void;
    onSave: () => void;
}

export default function AddSection({ page, onCancel, onSave }: PopUpInputPros) {
    const [sectionId, setSectionId] = useState("")
    const [title, setTitle] = useState("")
    const [text, setText] = useState("")
    const apiUrl = import.meta.env.VITE_API_URL;

    const createSection = async () => {
        try {
            const response = await fetch(`${apiUrl}/pages/${page}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    sectionId,
                    title,
                    text
                }),
            });
            const { data, error } = await response.json();
            if (response.ok) {
                addToast({
                    title: "Sparad",
                    description: `${data.id} sparades i databasen`,
                    color: "success",
                    variant: "solid",
                    timeout: 3000
                });
            } else {
                addToast({
                    title: "Något gick fel",
                    description: `Error: ${error}`,
                    color: "danger",
                    variant: "solid",
                    timeout: 3000
                })
            }
            return;
        } catch (error) {
            console.error("Error: ", error);
        }
    }
    
    return (
        <div className="mt-4 p-4 border rounded bg-gray-50 flex flex-col text-center">
            <Textarea
                classNames={{ label: "font-medium" }}
                className="mb-3"
                size="lg"
                variant="bordered"
                label={`Skriv ID för sektionen. (${page} + en siffra räcker, detta är enbart för servern)`}
                placeholder={"ID för sektionen:"}
                value={sectionId}
                onChange={(e) => setSectionId(e.target.value)}
            />
            <Textarea
                classNames={{ label: "font-medium" }}
                className="mb-3"
                size="lg"
                variant="bordered"
                label={"Skriv in Titel som te. x. fråga i FAQ"}
                placeholder={`Titel för sektionen:`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <Textarea
                classNames={{ label: "font-medium" }}
                size="lg"
                variant="bordered"
                label={"Skriv in Text som te. x. svar i FAQ"}
                placeholder={`Text för sektionen:`}
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <div className="mt-3">
                <Button className="mx-0.5" variant="ghost" color="success" onPress={() => {
                    createSection();
                    setSectionId("");
                    setText("");
                    setTitle("");
                    onCancel();
                    onSave();
                }}>
                    Spara
                </Button>
                <Button className="mx-0.5" variant="ghost" color="danger" onPress={() => {
                    setSectionId("");
                    setText("");
                    setTitle("");
                    onCancel();
                }}>
                    Avbryt
                </Button>
            </div>
        </div>
    )
}