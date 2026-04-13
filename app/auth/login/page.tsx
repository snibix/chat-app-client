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
import Link from "next/link";
import { useForm } from "react-hook-form";
import z from "zod";

const loginShema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "6 Caractère minimum"),
});

type LoginForm = z.infer<typeof loginShema>;

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginShema),
  });

  const { handleLogin, isLoading, error } = useAuth();

  const onSubmit = async (data: LoginForm) => {
    await handleLogin(data.email, data.password);
  };

  return (
    <Card className="w-full max-w-sm m-auto font-sans">
      <CardHeader>
        <CardTitle className="text-center text-3xl">Connexion</CardTitle>
        <CardDescription className="text-center">
          Connectez-vous pour commencer a parler avec vos amis
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <div className="flex flex-col gap-4">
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
              {errors.email && <p>{errors.email.message}</p>}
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
              <Link
                href="#"
                className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
              >
                mot de passe oublier ?
              </Link>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2 pointer">
          <Button
            type="submit"
            className="w-full cursor-pointer bg-cyan-700"
            disabled={isLoading}
          >
            {isLoading ? "Connexion..." : "Connexion"}
          </Button>
          <Button className="bg-sky-600 w-full">
            <Link href={"/auth/register"}>Inscription</Link>
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export default LoginPage;
