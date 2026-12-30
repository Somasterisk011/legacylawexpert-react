import { useState } from "react";
import { useForm } from "react-hook-form";
import type { ContactFormData } from "../types/form_validation";
import { sendToWeb3Forms } from "../services/web3forms";
import { sendToGoogleSheet } from "../services/googleSheet";
import { toast } from "sonner";
import TurnstileWidget from "../common/TurnstileWidget";
const ContactForm = () => {
  const [turnstileToken, setTurnstileToken] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    mode: "onTouched",
  });

  const onSubmit = async (data: ContactFormData) => {
    if (!turnstileToken) {
      toast.error("Please complete the security verification.");
      return;
    }

    try {
      const payload = {
        ...data,
        turnstileToken,
      };
      const results = await Promise.allSettled([
        sendToGoogleSheet(payload),
        sendToWeb3Forms(data),
      ]);

      const googleResult = results[0];
      const emailResult = results[1];

      const sheetSuccess =
        googleResult.status === "fulfilled" &&
        googleResult.value.success === true;

      const emailSuccess =
        emailResult.status === "fulfilled" &&
        emailResult.value.success === true;

      if (sheetSuccess && emailSuccess) {
        // console.log("✅ Google Sheet Saved");
        // console.log("✅ Email Sent");

        reset();
        setTurnstileToken("");

        toast.success(
          "Thank you! Your enquiry has been submitted successfully.",
        );

        return;
      }

      if (sheetSuccess && !emailSuccess) {
        // console.warn("⚠️ Email notification failed.");

        reset();
        setTurnstileToken("");

        toast.warning(
          "Your enquiry has been recorded successfully. Email notification is temporarily unavailable.",
        );

        return;
      }

      if (!sheetSuccess && emailSuccess) {
        // console.warn("⚠️ Google Sheet failed.");

        reset();
        setTurnstileToken("");

        toast.warning(
          "Your enquiry has been sent successfully. Record storage is temporarily unavailable.",
        );

        return;
      }

      // console.error(results);

      toast.error(
        "We're unable to process your enquiry at the moment. Please try again shortly.",
      );
    } catch (error) {
      console.error(error);

      toast.error("Something went wrong. Please try again later.");
    }
  };

  return (
    <div
      className="border-2 border-white dark:border-gray-900 rounded-lg overflow-hidden md:min-w-200"
      id="contact"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white/35 dark:bg-black/35 backdrop-blur-xl border border-gray-300 p-10 cursor-box"
      >
        <div className="heading mb-5">
          <h3 className="md:text-2xl text-xl font-extrabold mb-2">
            Book Your Appointment
          </h3>
          <p className="md:text-sm text-xs font-extralight tracking-wide text-gray-900 dark:text-gray-300">
            Have questions about your legal matter? <br /> Contact us through
            the form and we’ll provide the clarity and direction you need.
          </p>
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1 md:gap-6 gap-4 md:mb-10 mb-2">
          <input
            type="text"
            {...register("website")}
            autoComplete="off"
            tabIndex={-1}
            className="hidden"
          />
          <div id="input" className="relative">
            <input
              type="text"
              id="floating_outlined_name"
              {...register("fullName", {
                required: "Full name is required.",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters.",
                },
                maxLength: {
                  value: 50,
                  message: "Name cannot exceed 50 characters.",
                },
                pattern: {
                  value: /^[A-Za-z.'\-\s]+$/,
                  message: "Enter a valid full name.",
                },
              })}
              className="block w-full md:text-sm text-xs h-12.5 px-4 text-slate-900 dark:text-slate-200 bg-transparent border-b outline-0 border-gray-800 dark:border-gray-300 appearance-none hover:border-brand-500-secondary- peer invalid:border-error-500 invalid:focus:border-error-500 text-ellipsis overflow-hidden text-nowrap pr-12"
              placeholder="Full Name"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.fullName.message}
              </p>
            )}
            <label
              htmlFor="floating_outlined_name"
              className="peer-placeholder-shown:-z-10 peer-focus:z-10 absolute text-[14px] leading-[150%] text-primary peer-focus:text-primary peer-invalid:text-error-500 focus:invalid:text-error-500 duration-300 transform translate-y-[-1.2rem] scale-75 top-2 z-10 origin-left bg-white dark:bg-black disabled:bg-gray-50-background- px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:translate-y-[-1.2rem] rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto inset-s-1 opacity-0 peer-focus:opacity-100"
            >
              Full Name
            </label>
          </div>

          <div id="input" className="relative">
            <input
              type="email"
              id="floating_outlined_email"
              autoComplete="off"
              {...register("email", {
                required: "Email is required.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address.",
                },
              })}
              className="block w-full md:text-sm text-xs h-12.5 px-4 text-slate-900 dark:text-slate-200 bg-transparent border-b outline-0 border-gray-800 dark:border-gray-300 appearance-none hover:border-brand-500-secondary- peer invalid:border-error-500 invalid:focus:border-error-500 text-ellipsis overflow-hidden text-nowrap pr-12"
              placeholder="Email Address"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
            <label
              htmlFor="floating_outlined_email"
              className="peer-placeholder-shown:-z-10 peer-focus:z-10 absolute text-[14px] leading-[150%] text-primary peer-focus:text-primary peer-invalid:text-error-500 focus:invalid:text-error-500 duration-300 transform translate-y-[-1.2rem] scale-75 top-2 z-10 origin-left bg-white dark:bg-black disabled:bg-gray-50-background- px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:translate-y-[-1.2rem] rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto inset-s-1 opacity-0 peer-focus:opacity-100"
            >
              Email Address
            </label>
          </div>

          <div id="input" className="relative">
            <input
              type="tel"
              id="floating_outlined_phone"
              autoComplete="off"
              {...register("phone", {
                required: "Phone number is required.",
                pattern: {
                  value: /^[6-9]\d{9}$/,
                  message: "Enter a valid 10-digit mobile number.",
                },
              })}
              className="block w-full md:text-sm text-xs h-12.5 px-4 text-slate-900 dark:text-slate-200 bg-transparent border-b outline-0 border-gray-800 dark:border-gray-300 appearance-none hover:border-brand-500-secondary- peer invalid:border-error-500 invalid:focus:border-error-500 text-ellipsis overflow-hidden text-nowrap pr-12"
              placeholder="Mobile Number"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">
                {errors.phone.message}
              </p>
            )}
            <label
              htmlFor="floating_outlined_phone"
              className="peer-placeholder-shown:-z-10 peer-focus:z-10 absolute text-[14px] leading-[150%] text-primary peer-focus:text-primary peer-invalid:text-error-500 focus:invalid:text-error-500 duration-300 transform translate-y-[-1.2rem] scale-75 top-2 z-10 origin-left bg-white dark:bg-black disabled:bg-gray-50-background- px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:translate-y-[-1.2rem] rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto inset-s-1 opacity-0 peer-focus:opacity-100"
            >
              Mobile Number
            </label>
          </div>

          <div id="input" className="relative">
            <input
              type="text"
              id="floating_outlined_subject"
              {...register("subject", {
                required: "Subject is required.",
                minLength: {
                  value: 5,
                  message: "Subject should be at least 5 characters.",
                },
                maxLength: {
                  value: 100,
                  message: "Subject cannot exceed 100 characters.",
                },
              })}
              className="block w-full md:text-sm text-xs h-12.5 px-4 text-slate-900 dark:text-slate-200 bg-transparent border-b outline-0 border-gray-800 dark:border-gray-300 appearance-none hover:border-brand-500-secondary- peer invalid:border-error-500 invalid:focus:border-error-500 text-ellipsis overflow-hidden text-nowrap pr-12"
              placeholder="Legal Matter"
            />
            {errors.subject && (
              <p className="mt-1 text-xs text-red-600">
                {errors.subject.message}
              </p>
            )}
            <label
              htmlFor="floating_outlined_subject"
              className="peer-placeholder-shown:-z-10 peer-focus:z-10 absolute text-[14px] leading-[150%] text-primary peer-focus:text-primary peer-invalid:text-error-500 focus:invalid:text-error-500 duration-300 transform translate-y-[-1.2rem] scale-75 top-2 z-10 origin-left bg-white dark:bg-black disabled:bg-gray-50-background- px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:translate-y-[-1.2rem] rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto inset-s-1 opacity-0 peer-focus:opacity-100"
            >
              Legal Matter
            </label>
          </div>

          <div id="input" className="relative">
            <textarea
              id="floating_outlined_textarea"
              {...register("message", {
                required: "Message is required.",
                minLength: {
                  value: 15,
                  message: "Message should contain at least 15 characters.",
                },
                maxLength: {
                  value: 1000,
                  message: "Message is too long.",
                },
              })}
              className="block w-full md:text-sm text-xs h-12.5 px-4 text-slate-900 dark:text-slate-200 bg-transparent border-b outline-0 border-gray-800 dark:border-gray-300 appearance-none hover:border-brand-500-secondary- peer invalid:border-error-500 invalid:focus:border-error-500 text-ellipsis overflow-hidden pr-12 pt-5 text-wrap"
              placeholder="Brief Description of Your Case"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600">
                {errors.message.message}
              </p>
            )}
            <label
              htmlFor="floating_outlined_textarea"
              className="peer-placeholder-shown:-z-10 peer-focus:z-10 absolute text-[14px] leading-[150%] text-primary peer-focus:text-primary peer-invalid:text-error-500 focus:invalid:text-error-500 duration-300 transform translate-y-[-1.2rem] scale-75 top-2 z-10 origin-left bg-white dark:bg-black disabled:bg-gray-50-background- px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:translate-y-[-1.2rem] rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto inset-s-1 opacity-0 peer-focus:opacity-100"
            >
              Brief Description of Your Case
            </label>
          </div>
        </div>

        <div className="flex md:flex-row md:items-center justify-between flex-col">
          <div className="md:mt-6 mt-0">
            <TurnstileWidget
              onVerify={(token) => setTurnstileToken(token)}
              onExpire={() => setTurnstileToken("")}
            />
          </div>

          <div className="flex flex-row md:flex-row-reverse gap-4">
            <button
              className={`w-fit rounded-lg md:text-sm text-xs md:px-5 md:py-2 px-3 py-1 focus:outline-none md:h-12.5 h-10 border bg-black hover:bg-black focus:bg-black border-violet-500-violet- text-white focus:ring-4 focus:ring-black/20 hover:ring-4 hover:ring-black/20 transition-all duration-300"
            type="submit"
            disabled={isSubmitting || !turnstileToken}
            ${
              isSubmitting ? "opacity-60 cursor-not-allowed" : "hover:bg-black"
            }`}
            >
              <div className="flex gap-2 items-center md:text-sm text-xs">
                {isSubmitting ? "Submitting..." : "Book Appointment"}
              </div>
            </button>
            <button
              className="w-fit rounded-lg md:text-sm text-xs md:px-5 md:py-2 px-3 py-1 focus:outline-none md:h-12.5 h-10 border bg-transparent border-primary text-primary focus:ring-4 focus:ring-gray-100"
              type="reset"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
