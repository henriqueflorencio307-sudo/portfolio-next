"use client";

import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { showAlert } from "@/app/utils/showAlert";

export function CallToAction() {
  const [form, setForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { t } = useTranslation("global");
  const actionTranslation = t("main.action", {
    returnObjects: true,
  }) as ActionTranslation;

  function toggle() {
    setForm(!form);
  }

  interface MessageInterface {
    nome: string;
    email: string;
    mensagem: string;
  }

  interface ActionTranslation {
    header: string;
    main: string;
    action: string;
    form: {
      failure: {
        sending_error: {
          header: string;
          main: string;
        };
        input_error: {
          name: {
            required: string;
          };
          email: {
            required: string;
            invalid: string;
          };
          message: {
            required: string;
            max_lenght: string;
          };
        };
      };
      success: {
        header: string;
        main: string;
      };
      inputs: {
        name: {
          placeholder: string;
          label: string;
        };
        email: {
          placeholder: string;
          label: string;
        };
        message: {
          placeholder: string;
          label: string;
        };
      };
      comands: {
        send: string;
        back: string;
      };
    };
  }

  const zodSchema = z.object({
    nome: z.string().min(1, {
      message: actionTranslation.form.failure.input_error.name.required,
    }),
    email: z
      .string()
      .min(1, {
        message: actionTranslation.form.failure.input_error.email.required,
      })
      .email({
        message: actionTranslation.form.failure.input_error.email.invalid,
      }),
    mensagem: z
      .string()
      .min(1, {
        message: actionTranslation.form.failure.input_error.message.required,
      })
      .max(1500, {
        message: actionTranslation.form.failure.input_error.message.max_lenght,
      }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MessageInterface>({
    resolver: zodResolver(zodSchema),
    mode: "onBlur",
  });

  async function sendContactForm(data: {
    nome: string;
    email: string;
    mensagem: string;
  }) {
    const res = await fetch("/api/mail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    return res;
  }

  async function onSubmit(data: MessageInterface) {
    try {
      setIsLoading(true);

      const res = await sendContactForm(data);
      if (!res.ok) throw new Error(`/api/mail: ${res.status}`);

      showAlert({
        title: actionTranslation.form.success.header,
        message: actionTranslation.form.success.main,
        status: "success",
      });
      
    } catch (e: unknown) {
      console.error(e);
      showAlert({
        title: actionTranslation.form.failure.sending_error.header,
        message: actionTranslation.form.failure.sending_error.main,
        status: "error",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section
      id="action"
      className="overflow-clip bg-slate-950 bg-[radial-gradient(70rem_40rem_at_85%_0%,oklch(var(--a)/.75),transparent)] text-white"
    >
      <div className="shell grid items-center gap-12 py-24 lg:min-h-[70svh] lg:grid-cols-12 lg:py-32">
        <div className={form ? "lg:col-span-6" : "lg:col-span-10"}>
          <h2 className="display text-2xl leading-relaxed md:leading-tight font reveal-wipe sm:text-clamp-section">
            {actionTranslation.header}
          </h2>
          <p className="mt-7 max-w-2xl text-clamp-subtitle leading-relaxed text-white/85">
            {actionTranslation.main}
          </p>
          <button
            type="button"
            onClick={toggle}
            aria-expanded={form}
            className="btn btn-primary mt-9 rounded-none px-8"
          >
            {form ? actionTranslation.form.comands.back : actionTranslation.action}
          </button>
        </div>
        {form && (
          <form
            noValidate
            className="enter flex flex-col gap-5 border border-base-content/15 bg-base-200 p-6 text-base-content shadow-2xl sm:p-9 lg:col-span-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            <label className="form-control">
              <span className={`label-text mb-2 ${errors.nome ? "text-error" : ""}`}>
                {errors.nome?.message ?? actionTranslation.form.inputs.name.label}
              </span>
              <input
                autoFocus
                type="text"
                {...register("nome")}
                aria-invalid={!!errors.nome}
                placeholder={actionTranslation.form.inputs.name.placeholder}
                className="input input-bordered w-full rounded-none bg-base-100 focus:border-primary focus:outline-primary"
              />
            </label>
            <label className="form-control">
              <span className={`label-text mb-2 ${errors.email ? "text-error" : ""}`}>
                {errors.email?.message ?? actionTranslation.form.inputs.email.label}
              </span>
              <input
                type="email"
                {...register("email")}
                aria-invalid={!!errors.email}
                placeholder={actionTranslation.form.inputs.email.placeholder}
                className="input input-bordered w-full rounded-none bg-base-100 focus:border-primary focus:outline-primary"
              />
            </label>
            <label className="form-control">
              <span className={`label-text mb-2 ${errors.mensagem ? "text-error" : ""}`}>
                {errors.mensagem?.message ?? actionTranslation.form.inputs.message.label}
              </span>
              <textarea
                {...register("mensagem")}
                aria-invalid={!!errors.mensagem}
                placeholder={actionTranslation.form.inputs.message.placeholder}
                className="input input-bordered w-full rounded-none bg-base-100 focus:border-primary focus:outline-primary h-36 py-3"
              />
            </label>
            <button className="btn btn-primary self-end rounded-none px-8" disabled={isLoading}>
              {isLoading && <span className="loading loading-spinner"></span>}
              {actionTranslation.form.comands.send}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
