import {useForm} from "react-hook-form";
import {checkPasswordSecurity} from "../../../../shared/utils/checkPasswordSecurity";
import {useAuth} from "../../hooks/useAuth";
import {Link} from "react-router";
import type {LoginData} from "../../types/formTypes";
import {LuLock, LuMail} from "react-icons/lu";
import Input from "../../../../shared/ui/components/Input";
import Button from "../../../../shared/ui/components/Button";
import {AuthSubmitLoader} from "../../../../shared/ui/components/Loaders";

const Login = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: {errors, isSubmitting},
  } = useForm<LoginData>();

  const password = watch("password");
  const passwordcheck = checkPasswordSecurity(password);

  const {login: loginUser} = useAuth();

  return (
    <section className="flex w-full items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-white/20 bg-black/30 p-8 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur-[3px]">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-(--foreground)">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-(--muted)">
            Sign in to continue watching with Watchly.
          </p>
        </div>
        <form
          className="space-y-5"
          onSubmit={handleSubmit(loginUser)}
          noValidate
        >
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
            placeholder="*********"
            icon={<LuLock size={18} />}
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

          <Button
            type="submit"
            className="w-full px-4 py-2.5  transition hover:bg-(--primary-hover) focus:outline-none focus:ring-2 focus:ring-(--primary)"
            disabled={isSubmitting}
          >
            {isSubmitting ? <AuthSubmitLoader /> : "login"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-(--muted)">
          Don&apos;t have an account?{" "}
          <Link
            to="/auth/register"
            className="font-semibold text-(--primary) hover:underline"
          >
            Register
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Login;
