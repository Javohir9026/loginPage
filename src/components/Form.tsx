import { useState } from "react";
import { toast } from "react-toastify";
const Form = () => {
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const HandleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = e.target as HTMLFormElement;
    const email = target.email as HTMLInputElement;
    const pw = target.pw as HTMLInputElement;

    if (!email.value && !pw.value) {
      setEmailError("email kiriting");
      setPasswordError("parol kiriting");
      return;
    }

    if (!email.value.includes("@")) {
      return setEmailError("Email kiritish uchun @ belgisi bo'lishi shart");
    }
    setEmailError("");
    if (pw.value.length < 6) {
      return setPasswordError(
        "parol kamida 6 ta belgidan iborat bolishi shart"
      );
    }
    setPasswordError("");

    pw.value = "";
    email.value = "";
    toast.success("Succesfully signed");
  };
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <form
        onSubmit={HandleSubmit}
        className="bg-white max-w-[400px] w-full flex flex-col gap-4 p-4 rounded-md shadow-2xl"
      >
        <h1 className=" flex items-center text-5xl font-extrabold dark:text-black">
          LOGIN
          <span className="bg-blue-100 text-blue-800 text-2xl font-semibold me-2 px-2.5 py-0.5 rounded-sm dark:bg-blue-200 dark:text-blue-800 ms-2">
            BETA
          </span>
        </h1>

        <input
          type="text"
          name="email"
          placeholder="email"
          className="py-2 px-1 border border-slate-400 rounded-md"
        />
        {emailError && (
          <span className="text-red-500 text-[15px]">{emailError}</span>
        )}

        <input
          type="password"
          placeholder="password"
          name="pw"
          className="border py-2 px-1 border-slate-400 rounded-md"
        />
        {passwordError && (
          <span className="text-red-500 text-[15px]">{passwordError}</span>
        )}
        <button
          type="button"
          className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-purple-200 rounded-md text-sm px-5 py-2.5 text-center me-2 mb-2 w-full font-bold"
        >
          LOGIN
        </button>
      </form>
    </div>
  );
};

export default Form;
