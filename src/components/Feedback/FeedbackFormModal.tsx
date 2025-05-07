import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { useState } from "react";
import {
  Form,
  Input,
  Select,
  SelectItem,
  Textarea,
  Button,
  Checkbox,
} from "@heroui/react";

import Rating from "./Rating";

import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";

interface FeedbackFormData {
  category: "BUG" | "SUGGESTION" | "OTHER";
  message: string;
  rating: number;
  email?: string;
}

interface FeedbackFormProps {
  modalRef: React.RefObject<GeneralModalRef>;
  submitted: boolean;
  setSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function FeedbackFormModal({
  modalRef,
  submitted,
  setSubmitted,
}: FeedbackFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<FeedbackFormData>();

  const onSubmit: SubmitHandler<FeedbackFormData> = async (data) => {
    try {
      const response = await fetch(`http://localhost:3000/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          category: data.category.toUpperCase(),
        }),
      });

      if (!response.ok) {
        const error = await response.json();

        console.error("Error", error);
        return;
      }
      const result = await response.json();

      console.log("Feedback sent:", result);
      setSubmitted(true);
      reset();
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  return (
    <GeneralModal ref={modalRef} title="Lämna feedback">
      {(data) =>
        submitted ? (
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-2">
              Tack för din feedback!
            </h2>
            <p className="text-gray-600">
              Vi uppskattar att du tog dig tid att skriva till oss.
            </p>
            <Button
              className="mt-4 bg-yellow-500"
              onPress={() => setSubmitted(false)}
            >
              Skicka mer feedback
            </Button>
          </div>
        ) : (
          <Form
            onSubmit={handleSubmit(onSubmit)}
            className="flex items-center sm:items-start mb-4"
          >
            <Controller
              name="rating"
              control={control}
              rules={{ required: "Betyg krävs" }}
              render={({ field }) => (
                <>
                  <Rating value={field.value} onChange={field.onChange} />
                  {errors.rating && (
                    <p className="text-rose-600">{errors.rating.message}</p>
                  )}
                </>
              )}
            />

            <div className="flex flex-col sm:flex-row gap-4 mt-3">
              <Input
                className="w-64"
                errorMessage="Please enter a valid email"
                label="Email (frivilligt)"
                labelPlacement="outside"
                placeholder="Enter your email"
                type="email"
                {...register("email")}
              />

              <Select
                isRequired
                className="w-64"
                label="Kategori"
                labelPlacement="outside"
                placeholder="Select a category"
                {...register("category")}
              >
                <SelectItem key="bug">Bugg</SelectItem>
                <SelectItem key="suggestion">Förslag</SelectItem>
                <SelectItem key="other">Övrigt</SelectItem>
              </Select>
            </div>
            <Textarea
              isRequired
              className="w-64 sm:w-full"
              label="Meddelande"
              labelPlacement="outside"
              placeholder="Enter your message"
              {...register("message")}
            />
            <div className="flex flex-col sm:flex-row w-full justify-end items-center mt-6 gap-4">
              {/* <div className="flex flex-col sm:flex-row w-full justify-between items-center mt-6 gap-4"> */}
              {/* <Checkbox color="warning">Gör mig anonym</Checkbox> */}
              <Button className="bg-yellow-500" type="submit">
                Skicka feedback
              </Button>
            </div>
          </Form>
        )
      }
    </GeneralModal>
  );
}
