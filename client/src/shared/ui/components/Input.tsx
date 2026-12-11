import {forwardRef, memo, type InputHTMLAttributes} from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({label, error, className = "", id, ...props}, ref) => {
    const inputId = id ?? props.name;

    return (
      <div>
        {label && <label htmlFor={inputId}>{label}</label>}
        <input
          ref={ref}
          id={inputId}
          className={className}
          aria-invalid={!!error}
          {...props}
        />
        {error && <p role="alert">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";

export default memo(Input);