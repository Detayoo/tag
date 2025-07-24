import { searchTag } from "@/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, TextField } from ".";
import { SearchedTag } from "@/modals/SearchedTag";

export const TagForm = () => {
  const [tagNumber, setTagNumber] = useState("");
  const [regNumber, setRegNumber] = useState("");
  const [showModal, setShowModal] = useState(false);

  const {
    register,
    formState: { errors, isValid },
    watch,
    handleSubmit,

    reset,
  } = useForm({
    defaultValues: {
      tagNumber: "",
      carRegistrationNumber: "",
    },
    resolver: zodResolver(searchTag),
  });
  const values = watch();

  const onSubmit = () => {
    setTagNumber(values?.tagNumber);
    setRegNumber(values?.carRegistrationNumber);
    reset();
    setShowModal(true);
  };

  return (
    <div className="bg-white p-[30px] max-sm:p-[20px] rounded-[13px]">
      <h3 className="text-[#343434] text-[32px] max-sm:text-[26px] my-5 font-[600]">
        Verify your car registration number
      </h3>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-y-8"
      >
        <TextField
          label="Tag Number"
          {...register("tagNumber")}
          error={errors?.tagNumber?.message as string}
          placeholder="Enter Tag Number"
        />
        <TextField
          label="Car Registration Number"
          {...register("carRegistrationNumber")}
          error={errors?.carRegistrationNumber?.message as string}
          placeholder="Enter Car Registration Number"
        />

        <Button title="Submit" type="submit" disabled={!isValid} />
      </form>

      <SearchedTag
        tagNumber={tagNumber}
        registrationNumber={regNumber}
        showModal={showModal}
        closeModal={() => {
          setShowModal(false);
          setTagNumber(values?.tagNumber);
          setRegNumber(values?.carRegistrationNumber);
        }}
      />
    </div>
  );
};
