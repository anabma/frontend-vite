import { useState, useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Input, Form, Button, Select, SelectItem } from "@heroui/react";

import useUserStore from "@/store/useUserStore";

import { IRegisterFormInput } from "@/types";

export default function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string>("175");
  const { register, handleSubmit, reset, setValue } =
    useForm<IRegisterFormInput>();
  const { user } = useUserStore();

  useEffect(() => {
    setValue("seats", Number(selectedSeats));
  }, [selectedSeats, setValue]);
  const apiUrl = import.meta.env.VITE_API_URL;

  const onSubmit: SubmitHandler<IRegisterFormInput> = async (data) => {
    try {
      const response = await fetch(`${apiUrl}/register`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          seats: Number(data.seats),
          // phone: Number(data.phone),
        }),
      });

      if (response.ok) {
        const data = await response.json();

        console.log(data);
        reset();
        setSubmitted(true);
        setError(null);
      } else {
        setError("Registreringen misslyckades. Försök igen.");
      }
    } catch (error) {
      setError(
        "Något gick fel. Kontrollera din internetanslutning och försök igen."
      );
    }
  };

  return (
    <div className="p-6 border-small border-branding3 bg-white rounded-medium">
      {submitted ? (
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-semibold text-green-700 mb-2">
            Tack för din registrering!
          </h3>
          <p className="text-md text-gray-700">
            Vi kontaktar dig inom kort för att bekräfta nästa steg.
          </p>
        </div>
      ) : (
        <Form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4 justify-center mb-10 w-full">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <Input
                isRequired
                labelPlacement="outside"
                label="Förnamn"
                placeholder="Enter your first name"
                type="text"
                {...register("firstName")}
              /> */}
              <Input
                value={user ? user.firstName : ''}
                label="Förnamn"
                labelPlacement="outside"
                placeholder="Enter your first name"
                type="text"
                isDisabled={true}
              />
              <Input
                value={user ? user.lastName : ''}
                label="Efternamn"
                labelPlacement="outside"
                placeholder="Enter your last name"
                type="text"
                isDisabled={true}
              />
              {/* <Input
                isRequired
                label="Efternamn"
                labelPlacement="outside"
                placeholder="Enter your last name"
                type="text"
                {...register("lastName")}
              /> */}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <Input
                isRequired
                label="Email"
                labelPlacement="outside"
                placeholder="Enter your email"
                type="email"
                {...register("email")}
              /> */}
              <Input
                value={user ? user.email : ''}
                label="Email"
                labelPlacement="outside"
                placeholder="Enter your email"
                type="text"
                isDisabled={true}
              />
              {/* <Input
                isRequired
                label="Telefonnummer"
                labelPlacement="outside"
                placeholder="Enter your phone number"
                type="tel"
                {...register("phone")}
              /> */}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                isRequired
                label="Förening"
                labelPlacement="outside"
                placeholder="Enter your association"
                type="text"
                {...register("association")}
              />
              <Select
                isRequired
                label="Välj antal kursplatser"
                labelPlacement="outside"
                selectedKeys={[selectedSeats]}
                onSelectionChange={(keys) => {
                  const value = Array.from(keys)[0].toString();

                  setSelectedSeats(value);
                  setValue("seats", Number(value));
                }}
              >
                {["25", "50", "75", "100", "125", "150", "175"].map((num) => (
                  <SelectItem key={num}>{num}</SelectItem>
                ))}
              </Select>
            </div>
          </div>
          <div className="flex flex-col gap-2  items-center w-full ">
            {error && (
              <p className="text-red-600 font-medium text-center">{error}</p>
            )}

            {/* <Button
              type="button"
              color="primary"
              className="w-52 sm:w-72 font-medium text-md"
            >
              Konto kopplat till Google
            </Button> */}
            <Button
              type="submit"
              className="w-52 sm:w-72 bg-branding2 font-medium text-md"
            >
              Registrera
            </Button>
          </div>
        </Form>
      )}
    </div>
  );
}
