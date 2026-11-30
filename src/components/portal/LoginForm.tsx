"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SimulatedBadge from "@/components/shared/SimulatedBadge";
import data from "@/data/portal.json";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState(data.demo.email);
  const [password, setPassword] = useState(data.demo.password);
  const [error, setError] = useState("");

  return (
    <form
      data-testid="login-form"
      noValidate
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.trim().toLowerCase() === data.demo.email && password === data.demo.password) {
          sessionStorage.setItem("fs-demo-auth", "1");
          router.push("/portal/dashboard");
        } else {
          setError("Email or password does not match the demo account.");
        }
      }}
    >
      <div>
        <label htmlFor="login-email" className="block font-display text-sm tracking-wider">Email</label>
        <input id="login-email" name="email" type="email" autoComplete="username" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby={error ? "login-error" : undefined} />
      </div>
      <div>
        <label htmlFor="login-password" className="block font-display text-sm tracking-wider">Password</label>
        <input id="login-password" name="password" type="password" autoComplete="current-password" required className="field" value={password} onChange={(e) => setPassword(e.target.value)} aria-describedby={error ? "login-error" : undefined} />
      </div>
      {error && (
        <p id="login-error" role="alert" className="border-l-4 border-white bg-[#B91C1C] px-3 py-2 text-sm font-medium text-white">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary">Sign in</button>
        <SimulatedBadge label="Simulated login, no network" />
      </div>
    </form>
  );
}
