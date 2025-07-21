import {
  ChangeEventHandler,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  useState,
} from "react";
import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type TextProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  value?: string;
  error?: string;
  placeholder?: string;
  divClass?: string;
  disabled?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  questionMark?: boolean;
  src?: string;
  isRequired?: boolean;
  isOptional?: boolean;
  hideLabel?: boolean;
  inputClassName?: string;
};

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  value?: string;
  error?: string;
  placeholder?: string;
  divClass?: string;
  disabled?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  isRequired?: boolean;
  isOptional?: boolean;
};

const TextField = ({
  placeholder,
  divClass,
  disabled,
  error,
  label,
  onChange,
  questionMark,
  src,
  isRequired,
  isOptional,
  hideLabel,
  inputClassName,
  ...rest
}: TextProps) => (
  <TooltipProvider>
    <div className={`${divClass}`}>
      <div className="flex gap-x-2 items-center mb-2">
        <label className={`text-sm ${hideLabel && "opacity-0"}`}>
          {label} {isOptional && <span className="opacity-50">(Optional)</span>}
          {isRequired && <sup className="text-red-500">*</sup>}
        </label>
        {questionMark && (
          <Tooltip>
            <TooltipTrigger>
              <Image
                src="/images/question-mark.svg"
                alt=""
                width={18}
                height={18}
                className="cursor-pointer"
              />
            </TooltipTrigger>
            <TooltipContent className="bg-white drop-shadow-2xl rounded-[5px] p-2 text-sm">
              <p className="text-default-black"></p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
      <div
        className={`rounded-[5px] border pr-4 flex justify-between items-center ${
          disabled ? "bg-disabled-bg" : "bg-white"
        } ${error ? "border-red-500" : "border-border"}`}
      >
        <Input
          type="text"
          placeholder={placeholder}
          disabled={disabled}
          onChange={onChange}
          {...rest}
          className={`w-full h-12 py-1 text-[14px] placeholder:text-[#00042D26] caret-default-black placeholder:text-sm flex-1 ${inputClassName}`}
        />
        {!!src && (
          <div className="relative h-7 w-7">
            <Image src={src ?? ""} alt="" fill objectFit="contain" />
          </div>
        )}
      </div>

      {error && <p className="text-[12px] text-red-500 mt-[2px]">{error}</p>}
    </div>
  </TooltipProvider>
);

const PhoneNumberField = ({
  placeholder,
  divClass,
  disabled,
  error,
  label,
  onChange,
  questionMark,
  src,
  isRequired,
  ...rest
}: TextProps) => (
  <TooltipProvider>
    <div className={`${divClass}`}>
      <div className="flex gap-x-2 items-center mb-2">
        <label className="text-sm">
          {label}
          {isRequired && <sup className="text-red-500">*</sup>}
        </label>
        {questionMark && (
          <Tooltip>
            <TooltipTrigger>
              <Image
                src="/images/question-mark.svg"
                alt=""
                width={18}
                height={18}
                className="cursor-pointer"
              />
            </TooltipTrigger>
            <TooltipContent className="bg-white drop-shadow-2xl rounded-[5px] p-2 text-sm">
              <p className="text-default-black"></p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
      <div className={`rounded-[5px] flex gap-x-4 items-center`}>
        <Select>
          <SelectTrigger
            className={`w-[90px] bg-white min-h-12 border rounded-[5px] ${
              error ? "border-red-500" : "border-border"
            }`}
          >
            <SelectValue placeholder="+234" />
          </SelectTrigger>
          <SelectContent className="max-w-[90px]">
            <SelectItem value="light">+237</SelectItem>
          </SelectContent>
        </Select>

        <input
          type="text"
          placeholder={placeholder}
          disabled={disabled}
          onChange={onChange}
          {...rest}
          maxLength={10}
          className={`w-full h-12 py-1 px-4 text-[14px] bg-white placeholder:text-[#00042D26] caret-default-black placeholder:text-sm focus:outline-none flex-1 rounded-[5px] border ${
            error ? "border-red-500" : "border-border"
          }`}
        />
        {!!src && (
          <div className="relative h-7 w-7">
            <Image src={src ?? ""} alt="" fill objectFit="contain" />
          </div>
        )}
      </div>

      {error && <p className="text-[12px] text-red-500 mt-[2px]">{error}</p>}
    </div>
  </TooltipProvider>
);

const PasswordField = ({
  placeholder,
  divClass,
  disabled,
  error,
  label,
  onChange,
  isRequired,
  ...rest
}: TextProps) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className={`${divClass}`}>
      <div className="flex gap-x-2 items-center mb-2">
        <label className="text-sm">
          {label}
          {isRequired && <sup className="text-red-500">*</sup>}
        </label>
      </div>
      <div
        className={`rounded-[5px] border px-4 flex justify-between items-center bg-white ${
          error ? "border-red-500" : "border-[#00042D26]"
        }`}
      >
        <input
          type={!showPassword ? "password" : "text"}
          placeholder={placeholder}
          disabled={disabled}
          onChange={onChange}
          autoComplete={(rest.autoComplete as string) ?? "new-password"}
          {...rest}
          className={`w-full h-12 py-1 text-[14px] placeholder:text-[#00042D26] caret-default-black placeholder:text-sm focus:outline-none flex-1`}
        />

        <Image
          onClick={() => setShowPassword(!showPassword)}
          src={showPassword ? "/images/hide.svg" : "/images/show.svg"}
          alt=""
          width={20}
          height={16}
          className="cursor-pointer"
        />
      </div>

      {error && <p className="text-[12px] text-red-500 mt-[2px]">{error}</p>}
    </div>
  );
};

const TextArea = ({
  placeholder,
  divClass,
  disabled,
  error,
  label,
  onChange,
  isRequired,
  isOptional,
  ...rest
}: TextAreaProps) => (
  <div className={`${divClass}`}>
    <div className="flex gap-x-2 items-center mb-2">
      <label className="text-sm">
        {label} {isOptional && <span className="opacity-50">(Optional)</span>}
        {isRequired && <sup className="text-red-500">*</sup>}
      </label>
    </div>

    <Textarea
      placeholder={placeholder}
      disabled={disabled}
      onChange={onChange}
      {...rest}
      className={`w-full h-12 py-1 text-[14px] placeholder:text-[#00042D26] caret-default-black placeholder:text-sm focus:outline-none rounded-[5px] border px-4 flex justify-between items-center bg-white ${
        error ? "border-red-500" : "border-border"
      } `}
    />

    {error && <p className="text-[12px] text-red-500 mt-[2px]">{error}</p>}
  </div>
);

export { TextField, PhoneNumberField, PasswordField, TextArea };
