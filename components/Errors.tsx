import Image from "next/image";

export const FetchError = ({
  refetch,
  message,
  className,
  errorCode,
}: {
  refetch: () => void;
  message: string;
  className?: string;
  errorCode?: number;
}) => {
  return (
    <div
      className={`py-[100px] min-h-[60vh] flex flex-col justify-center items-center text-center ${className}`}
    >
      <Image
        src="/icons/empty-folder.svg"
        className="mx-auto"
        alt=""
        width={107}
        height={107}
      />

      <p className="my-[20px] text-[14px] max-w-[350px] opacity-90">{message}</p>

      {errorCode !== 403 && (
        <button
          onClick={refetch}
          className="text-[14px] rounded-[5px] text-white bg-primary px-[15px] py-[8px] cursor-pointer"
        >
          Refetch
        </button>
      )}
    </div>
  );
};

export const EmptyList = ({
  className,
  message1,
  message2,
}: {
  className?: string;
  message1?: string;
  message2?: string;
}) => {
  return (
    <div
      className={`py-[100px] w-[350px] mx-auto min-h-[60vh] flex flex-col justify-center items-center text-center  ${className}`}
    >
      <Image
        src="/icons/empty-folder.svg"
        className="mx-auto"
        alt=""
        width={107}
        height={107}
      />

      <p className="text-[18px] mt-[30px] opacity-90">{message1}</p>
      <p className="mt-[5px] opacity-70">{message2 ?? "No record found"}</p>
    </div>
  );
};