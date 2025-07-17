import { ButtonHTMLAttributes } from "react";
import Image from "next/image";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  title: string;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
};
const Button = ({
  title,
  loading,
  disabled,
  className,
  ...rest
}: ButtonProps) => {
  const renderTitle = () => {
    if (loading)
      return (
        <Image
          src="/images/loading.gif"
          alt=""
          width={24}
          height={24}
          className="mx-auto"
        />
      );
    return title;
  };

  return (
    <button
      disabled={disabled}
      className={`h-12 w-full bg-primary text-default-black text-sm rounded-[5px] cursor-pointer ${className} ${
        disabled && "opacity-50"
      }`}
      {...rest}
    >
      {renderTitle()}
    </button>
  );
};

const FilterButton = ({
  setShowFilter,
  className,
}: {
  setShowFilter: (state: boolean) => void;
  className?: string;
}) => {
  return (
    <button
      onClick={() => setShowFilter(true)}
      type="button"
      className={`bg-[#2D424D1A] rounded-[5px] flex gap-x-3 items-center py-2 px-4 cursor-pointer  ${className}`}
    >
      <Image src="/icons/filter.svg" alt="" width={20} height={20} />
      <span className="text-sm text-[#2D424D]">Filter by</span>
      <Image src="/icons/black-arrow-down.svg" alt="" width={20} height={20} />
    </button>
  );
};
const ExportButton = ({ handleClick }: { handleClick: () => void }) => {
  return (
    <button
      onClick={handleClick}
      type="button"
      className="bg-primary-black rounded-[5px] flex gap-x-3 items-center py-2 px-4"
    >
      <Image src="/icons/export.svg" alt="" width={16} height={16} />
      <span className="text-white text-sm">Export</span>
    </button>
  );
};
export { Button, FilterButton, ExportButton };
