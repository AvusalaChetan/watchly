import {
  forwardRef,
  memo,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import {LuCircleAlert, LuEye, LuEyeOff} from "react-icons/lu";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  icon?: ReactNode;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({label, type = "text", className = "", id, error, icon, ...props}, ref) => {
    const autoId = useId();
    const inputId = id ?? props.name ?? autoId;
    const errorId = `${inputId}-error`;

    const [show, setShow] = useState(false);
    const isPassword = type === "password";
    const inputType = isPassword && show ? "text" : type;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-sm font-medium text-(--foreground) capitalize"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-(--muted)">
              {icon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={inputType}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className={`w-full rounded-md border bg-(--surface)/80 px-3 py-2.5 text-(--foreground) outline-none transition placeholder:text-(--muted) hover:border-(--border-hover) focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${
              icon ? "pl-10" : ""
            } ${isPassword ? "pr-10" : ""} ${
              error
                ? "border-(--primary) focus:ring-(--primary)/30"
                : "border-(--border) focus:border-(--foreground) focus:ring-(--foreground)/20"
            } ${className}`}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-3 flex items-center text-(--muted) transition hover:text-(--foreground)"
            >
              {show ? <LuEyeOff size={18} /> : <LuEye size={18} />}
            </button>
          )}
        </div>

        {error && (
          <p
            id={errorId}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-sm text-(--primary)"
          >
            <LuCircleAlert className="shrink-0" size={16} />
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export default memo(Input);