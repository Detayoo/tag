import Image from "next/image";

export const Loader = ({
  count,
  height,
  margin,
  full,
  className,
}: {
  count?: number;
  height?: string;
  margin?: string;
  full?: boolean;
  className?: string;
}) => {
  return (
    <div
      className={`flex-1 py-40 2xs:py-52 xs:py-60 w-full flex justify-center items-center bg-white ${className} ${height} ${
        full && "h-screen"
      }`}
    >
      <div className="h-[100px] w-[100px] relative">
        <Image src="/icons/loader.gif" alt="" fill priority />
      </div>
    </div>
  );
};

export const FullLoader = () => (
  <div
    className={`flex-1 w-full flex justify-center items-center bg-white h-screen`}
  >
    <div className="w-[200px] h-[200px] relative 2xs:h-[100px] 2xs:w-[100px]">
      <Image src="/icons/loader.gif" alt="" fill priority />
    </div>
  </div>
);

export const BigLoader = ({ message }: { message?: string }) => {
  return (
    <div className="w-full flex flex-col items-center py-40 2xl:py-[300px] flex-1">
      <div className="big_spinner" />
      {!!message && (
        <p className="text-sm text-center mt-3 text-primary">{message}</p>
      )}
    </div>
  );
};
export const ListLoader = ({ message }: { message?: string }) => {
  return (
    <div className="w-full flex flex-col items-center py-40 2xl:py-[300px] flex-1">
      <div className="spinner" />
      {!!message && (
        <p className="text-sm text-center mt-3 text-primary">{message}</p>
      )}
    </div>
  );
};
