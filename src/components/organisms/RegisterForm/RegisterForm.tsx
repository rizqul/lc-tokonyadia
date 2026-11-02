import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Button from "../../atoms/Button/Button";
import FormField from "../../molecules/FormField/FormField";

const registerSchema = z
  .object({
    email: z.string().email("email is not valid"),
    password: z.string().min(8, "Password must be at least 4 characters."),
    confirmPassword: z.string(),
    address: z.string().min(4, "address must be at least 4 character"),
    fullname: z.string().min(4, "Name must be at least 4 characters"),
    birthdate: z.string().date(),
    phoneNumber: z
      .string()
      .regex(/^\d{10}$/, { message: "invalid phone number" }),
  })
  .refine(
    (data) => {
      if (data.password !== data.confirmPassword) {
        return false;
      }

      return true;
    },
    {
      message: "password and confirm password not match",
      path: ["confirmPassword"],
    },
  );

export type RegisterFormValues = z.infer<typeof registerSchema>;

interface RegisterFormProps {
  error?: string;
  isLoading: boolean;
  onSubmit: (values: RegisterFormValues) => Promise<void>;
}

function RegisterForm({ error, isLoading, onSubmit }: RegisterFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormField
        id="fullname"
        label="Full Name"
        autoComplete="fullname"
        error={errors.fullname?.message}
        {...register("fullname")}
      />
      <FormField
        id="address"
        label="Address"
        error={errors.address?.message}
        {...register("address")}
      />
      <FormField
        id="birthdate"
        label="Birthdate"
        type="date"
        error={errors.birthdate?.message}
        {...register("birthdate")}
      />
      <FormField
        id="email"
        label="Email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <FormField
        id="phoneNumber"
        label="Phone Number"
        autoComplete="phoneNumber"
        error={errors.phoneNumber?.message}
        {...register("phoneNumber")}
      />
      <FormField
        id="password"
        label="Password"
        type="password"
        error={errors.password?.message}
        {...register("password")}
      />
      <FormField
        id="confirmPassword"
        label="Confirm Password"
        type="password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      {error ? (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Logging in…" : "Login"}
      </Button>
    </form>
  );
}

export default RegisterForm;
