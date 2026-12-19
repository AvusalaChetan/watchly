import {useForm} from "react-hook-form";
import {useAuth} from "../../hooks/useAuth";
import {checkPasswordSecurity} from "../../../../shared/utils/checkPasswordSecurity";
import {Link} from "react-router";
import {LuLock, LuMail, LuUser} from "react-icons/lu";
import Input from "../../../../shared/ui/components/Input";
import { AuthSubmitLoader } from "../../../../shared/ui/components/Loaders";

type RegisterFormData = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: {errors, isSubmitting},
  } = useForm<RegisterFormData>();

  const password = watch("password");
  const passwordcheck = checkPasswordSecurity(password);

  const {register: registerUser} = useAuth();

  return (
    <section className="flex w-full items-center justify-center px-4 ">
      <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white/10 p-8 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-(--foreground)">
            Create an account
          </h1>
          <p className="mt-2 text-sm text-(--muted)">
            Register to get started with Stremmer.
          </p>
        </div>
        <form
          className="space-y-5"
          onSubmit={handleSubmit(registerUser)}
          noValidate
        >
          <Input
            label="username"
            id="username"
            type="text"
            icon={<LuUser size={18}/>}
            autoComplete="username"
            className="w-full rounded-lg border border-(--border) bg-(--bg) px-3 py-2.5 text-(--foreground) outline-none transition placeholder:text-(--muted) focus:border-(--primary) focus:ring-2 focus:ring-(--primary)"
            placeholder="Your username"
            error={errors.username?.message}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address",
              },
            })}
          />

          <Input
            label="Email"
            type="email"
            icon={<LuMail size={18} />}
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address",
              },
            })}
          />

          <Input
            label="Password"
            type="password"
            icon={<LuLock size={18} />}
            placeholder="**********"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
          />

          {passwordcheck && (
            <p className="mt-1 text-sm text-(--primary)">{passwordcheck}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-(--primary) px-4 py-2.5 font-semibold text-white transition hover:bg-(--primary-hover) focus:outline-none focus:ring-2 focus:ring-(--primary)"
            disabled={isSubmitting}
          >
            {isSubmitting ? <AuthSubmitLoader/> : "Register"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-(--muted)">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="font-semibold text-(--primary) hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
