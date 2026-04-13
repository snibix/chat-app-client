"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import z from "zod";

const registerShema = z
  .object({
    name: z.string(),
    email: z.string().email("Email invalide"),
    password: z.string().min(6, "6 Caractere minimum"),
    password2: z.string(),
  })
  .refine((data) => data.password === data.password2, {
    message: "Les mots de passe correspondent pas",
    path: ["password2"],
  });

type RegisterForm = z.infer<typeof registerShema>;

function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerShema),
  });

  const { handleRegister, isLoading, error } = useAuth();

  const onSubmit = async (data: RegisterForm) => {
    await handleRegister(data.name, data.email, data.password);
  };

  return (
    <Card className="w-full max-w-sm m-auto font-sans">
      <CardHeader>
        <Link href="/auth/login">
          <ArrowLeft></ArrowLeft>
        </Link>
        <CardTitle className="text-center text-3xl">Inscription</CardTitle>
        <CardDescription className="text-center">
          Inscrivez vous pour commencer a parler avec vos amis
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent>
          <div className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-lg">
                Nom
              </Label>
              <Input
                id="name"
                type="name"
                placeholder="Peter"
                required
                {...register("name")}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email" className="text-lg">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password" className="text-lg">
                  Mot de passe
                </Label>
              </div>
              <Input
                id="password"
                type="password"
                required
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="grid gap-5">
              <div className="flex items-center">
                <Label htmlFor="password2" className="text-lg">
                  Retaper le mot de passe
                </Label>
              </div>
              <Input
                id="password2"
                type="password"
                required
                {...register("password2")}
              />
              {errors.password2 && (
                <p className="text-red-500 text-sm">
                  {errors.password2.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2 pointer mt-5">
          <Button type="submit" className="w-full cursor-pointer bg-cyan-700">
            {isLoading ? "Inscription ..." : "S'inscrire"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export default RegisterPage;
